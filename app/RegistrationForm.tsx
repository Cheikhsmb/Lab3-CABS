
import React, { useReducer } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type Errors = {
  [key: string]: string | undefined;
};

type State = {
  formData: FormData;
  errors: Errors;
  isSubmitting: boolean;
};

type Action =
  | { type: 'UPDATE_FIELD'; field: keyof FormData; value: string }
  | { type: 'SET_ERROR'; errors: Errors }
  | { type: 'CLEAR_ERRORS' }
  | { type: 'SET_SUBMITTING'; isSubmitting: boolean }
  | { type: 'RESET_FORM' };

const initialState: State = {
  formData: {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  },
  errors: {},
  isSubmitting: false,
};

const formReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value,
        },
        errors: {
          ...state.errors,
          [action.field]: undefined,
        },
      };
    case 'SET_ERROR':
      return {
        ...state,
        errors: action.errors,
      };
    case 'CLEAR_ERRORS':
      return {
        ...state,
        errors: {},
      };
    case 'SET_SUBMITTING':
      return {
        ...state,
        isSubmitting: action.isSubmitting,
      };
    case 'RESET_FORM':
      return {
        ...initialState,
      };
    default:
      return state;
  }
};

const RegistrationForm: React.FC = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const updateField = (field: keyof FormData, value: string) => {
    dispatch({ type: 'UPDATE_FIELD', field, value });
  };

  const validateForm = () => {
    const { formData } = state;
    const errors: Errors = {};

    // Required fields
    (Object.entries(formData) as [keyof FormData, string][]).forEach(([key, value]) => {
      if (!value.trim()) {
        errors[key] = 'Required';
      }
    });

    // Email format
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Invalid email';
    }

    // Password length
    if (formData.password && formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    // Confirm password match
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(errors).length > 0) {
      dispatch({ type: 'SET_ERROR', errors });
      return false;
    }

    dispatch({ type: 'CLEAR_ERRORS' });
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    dispatch({ type: 'SET_SUBMITTING', isSubmitting: true });

    // Simulate API call
    setTimeout(() => {
      dispatch({ type: 'SET_SUBMITTING', isSubmitting: false });
      Alert.alert('Success', 'Registration completed!');
      dispatch({ type: 'RESET_FORM' });
    }, 2000);
  };

  // Render form UI
  const { formData, errors, isSubmitting } = state;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
      <TextInput
        style={styles.input}
        placeholder="First Name"
        value={formData.firstName}
        onChangeText={text => updateField('firstName', text)}
      />
      {errors.firstName && <Text style={styles.error}>{errors.firstName}</Text>}
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        value={formData.lastName}
        onChangeText={text => updateField('lastName', text)}
      />
      {errors.lastName && <Text style={styles.error}>{errors.lastName}</Text>}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={formData.email}
        onChangeText={text => updateField('email', text)}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {errors.email && <Text style={styles.error}>{errors.email}</Text>}
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={formData.password}
        onChangeText={text => updateField('password', text)}
        secureTextEntry
      />
      {errors.password && <Text style={styles.error}>{errors.password}</Text>}
      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChangeText={text => updateField('confirmPassword', text)}
        secureTextEntry
      />
      {errors.confirmPassword && <Text style={styles.error}>{errors.confirmPassword}</Text>}
      <TouchableOpacity
        style={[styles.addButton, isSubmitting && { backgroundColor: '#aaa' }]}
        onPress={handleSubmit}
        disabled={isSubmitting}
      >
        <Text style={styles.addButtonText}>{isSubmitting ? 'Submitting...' : 'Register'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 16,
    marginBottom: 8,
  },
  addButton: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    borderRadius: 4,
    marginTop: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  error: {
    color: '#ff5252',
    marginBottom: 8,
    marginLeft: 4,
  },
});

export default RegistrationForm;
