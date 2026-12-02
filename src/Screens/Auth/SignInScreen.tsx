
import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';

import CommonTextInput from '../../Components/Common/CommonTextInput';

import {
  signInSchema,
  SignInValues,
} from '../../Schemas/authSchema';

import {
  setEmailId,
  setPassword,
  clearAuthError,
  LoginUser,
} from '../../Redux/Slices/AuthSlice';

import {
  useAppDispatch,
  useAppSelector,
} from '../../Redux/reduxHooks';

const SignInScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();

  const {
    emailId,
    password,
    signinLoader,
    error,
  } = useAppSelector(state => state.AuthSlice);

  const [errors, setErrors] = useState<
    Partial<Record<keyof SignInValues, string>>
  >({});

  const handleChange = (
    key: keyof SignInValues,
    value: string,
  ) => {
    if (key === 'email') {
      dispatch(setEmailId(value));
    }

    if (key === 'password') {
      dispatch(setPassword(value));
    }

    setErrors(prev => ({
      ...prev,
      [key]: '',
    }));

    dispatch(clearAuthError());
  };

  const handleSignIn = async () => {
    const formData: SignInValues = {
      email: emailId,
      password,
    };

    const result = signInSchema.safeParse(formData);

    if (!result.success) {
      const validationErrors: Partial<
        Record<keyof SignInValues, string>
      > = {};

      result.error.issues.forEach(issue => {
        const field = issue.path[0] as keyof SignInValues;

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
        LoginUser({
          emailId,
          password,
        }),
      ).unwrap();

      navigation.navigate('BottomNavigation');
    } catch (error) {
      console.log('Signin API error:', error);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>

        <View style={styles.container}>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>
              Welcome Back!
            </Text>

            <Text style={styles.subtitle}>
              Sign in to continue
            </Text>
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email ID</Text>

            <CommonTextInput
              value={emailId}
              placeholderText="Enter email address"
              onChange={(value: string) =>
                handleChange('email', value)
              }
              isDisabled={false}
              secureTextEntry={false}
              keyboardType="email-address"
            />

            <Text style={styles.errorText}>
              {errors.email || ' '}
            </Text>
          </View>

          {/* Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>

            <CommonTextInput
              value={password}
              placeholderText="Enter password"
              onChange={(value: string) =>
                handleChange('password', value)
              }
              isDisabled={false}
              secureTextEntry={true}
              keyboardType={undefined}
            />

            <Text style={styles.errorText}>
              {errors.password || ' '}
            </Text>
          </View>

          {/* API Error */}
          {!!error && (
            <Text style={styles.apiError}>
              {error}
            </Text>
          )}

          {/* Sign In Button */}
         <TouchableOpacity
  style={[
    styles.button,
    signinLoader && styles.disabledButton,
  ]}
  activeOpacity={0.8}
  disabled={signinLoader}
  onPress={handleSignIn}>

  {signinLoader ? (
    <ActivityIndicator
      size="small"
      color="#FFFFFF"
    />
  ) : (
    <Text style={styles.buttonText}>
      Sign In
    </Text>
  )}
</TouchableOpacity>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don't have an account?
            </Text>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('SignUpScreen')
              }>

              <Text style={styles.linkText}>
                {' '}Sign Up
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 30,
  },

  container: {
    width: '100%',
    maxWidth: 450,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },

  header: {
    marginBottom: 25,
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
  },

  inputGroup: {
    width: '100%',
    marginBottom: 8,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },

  errorText: {
    color: '#E53935',
    fontSize: 12,
    minHeight: 17,
    marginTop: 4,
  },

  apiError: {
    color: '#E53935',
    fontSize: 13,
    marginTop: 5,
    marginBottom: 5,
    textAlign: 'center',
  },

  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#2563EB',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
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
