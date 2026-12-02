import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

import CommonTextInput from '../../Components/Common/CommonTextInput';

import { signUpSchema, SignUpValues } from '../../Schemas/authSchema';

import {
  setUserName,
  setEmailId,
  setPassword,
  setConfirmPassword,
  resetAuthForm,
  clearAuthError,
  RegisterUSer,
  clearAuthFields,
} from '../../Redux/Slices/AuthSlice';

import { useAppDispatch, useAppSelector } from '../../Redux/reduxHooks';

const SignUpScreen = () => {
  const navigation = useNavigation<any>();

  const dispatch = useAppDispatch();

  const { userName, emailId, password, confrimPassword, singupLoader, error } =
    useAppSelector(state => state.AuthSlice);

  const [errors, setErrors] = useState<
    Partial<Record<keyof SignUpValues, string>>
  >({});

  const handleChange = (key: keyof SignUpValues, value: string) => {
    switch (key) {
      case 'username':
        dispatch(setUserName(value));
        break;

      case 'email':
        dispatch(setEmailId(value));
        break;

      case 'password':
        dispatch(setPassword(value));
        break;

      case 'confrimPassword':
        dispatch(setConfirmPassword(value));
        break;
    }

    setErrors(prev => ({
      ...prev,
      [key]: '',
    }));

    dispatch(clearAuthError());
  };

  const handleSignUp = async () => {
    const formData: SignUpValues = {
      username: userName,
      email: emailId,
      password,
      confrimPassword,
    };

    const result = signUpSchema.safeParse(formData);

    if (!result.success) {
      const validationErrors: Partial<Record<keyof SignUpValues, string>> = {};

      result.error.issues.forEach(issue => {
        const field = issue.path[0] as keyof SignUpValues;

        if (!validationErrors[field]) {
          validationErrors[field] = issue.message;
        }
      });

      setErrors(validationErrors);
      return;
    }

    setErrors({});
    dispatch(clearAuthError());

    try {
      await dispatch(
        RegisterUSer({
          userName,
          emailId,
          password,
        }),
      ).unwrap();

      dispatch(resetAuthForm());
      dispatch(clearAuthFields());

      navigation.navigate('BottomNavigation');
    } catch (error) {
      console.log('Signup API error:', error);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.formContainer}>
        <Text style={styles.title}>Create Account</Text>

        <Text style={styles.subtitle}>Sign up to get started</Text>

        {/* Username */}
        <Text style={styles.label}>Username</Text>

        <CommonTextInput
          value={userName}
          placeholderText="Enter username"
          onChange={(value: string) => handleChange('username', value)}
          isDisabled={false}
          secureTextEntry={false}
          keyboardType={undefined}
        />

        {!!errors.username && (
          <Text style={styles.errorText}>{errors.username}</Text>
        )}

        {/* Email */}
        <Text style={styles.label}>Email ID</Text>

        <CommonTextInput
          value={emailId}
          placeholderText="Enter email address"
          onChange={(value: string) => handleChange('email', value)}
          isDisabled={false}
          secureTextEntry={false}
          keyboardType="email-address"
        />

        {!!errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

        {/* Password */}
        <Text style={styles.label}>Password</Text>

        <CommonTextInput
          value={password}
          placeholderText="Enter password"
          onChange={(value: string) => handleChange('password', value)}
          isDisabled={false}
          secureTextEntry={true}
          keyboardType={undefined}
        />

        {!!errors.password && (
          <Text style={styles.errorText}>{errors.password}</Text>
        )}

        {/* Confirm Password */}
        <Text style={styles.label}>Confirm Password</Text>

        <CommonTextInput
          value={confrimPassword}
          placeholderText="Confirm password"
          onChange={(value: string) => handleChange('confrimPassword', value)}
          isDisabled={false}
          secureTextEntry={true}
          keyboardType={undefined}
        />

        {!!errors.confrimPassword && (
          <Text style={styles.errorText}>{errors.confrimPassword}</Text>
        )}

        {/* API Error */}
        {!!error && <Text style={styles.errorText}>{error}</Text>}

        {/* Signup Button */}
        <TouchableOpacity
          style={[styles.button, singupLoader && { opacity: 0.7 }]}
          activeOpacity={0.8}
          disabled={singupLoader}
          onPress={handleSignUp}
        >
          {singupLoader ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Sign Up</Text>
          )}
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>

          <TouchableOpacity onPress={() => navigation.navigate('SignInScreen')}>
            <Text style={styles.linkText}> Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  formContainer: {
    width: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#777777',
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
    marginTop: 12,
  },
  errorText: {
    color: '#E53935',
    fontSize: 12,
    marginTop: 5,
  },
  button: {
    height: 50,
    backgroundColor: '#2563EB',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
  },
  footerText: {
    color: '#666666',
    fontSize: 14,
  },
  linkText: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '700',
  },
});
