
import {
  GestureResponderEvent,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useState} from 'react';

import Scale from './Scale';

interface Props {
  isDisabled: boolean;
  value: any;
  placeholderText: string;
  errorText?: any;
  onChange: (value: any) => void;
  secureTextEntry: boolean;
  onBlur?: (value: any) => void;
  keyboardType: any;
  onPress?: (event: GestureResponderEvent) => void;
  maxChar?: number;
}

const CommonTextInput: React.FC<Props> = ({
  isDisabled,
  value,
  placeholderText,
  errorText,
  onChange,
  secureTextEntry,
  onBlur,
  keyboardType,
  maxChar,
}) => {
  const [isOnFocus, setIsOnFocus] = useState(false);
  const [isTextSecure, setIsTextSecure] = useState(secureTextEntry);


  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{flex: 1}}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}>
        <View
          style={[
            styles.inputContainer,
            isOnFocus && {borderColor: '#5534E1'},
            isDisabled && styles.disabledContainer,
          ]}>
          <TextInput
            style={[
              styles.textInput,
              isOnFocus && {borderColor: '#5534E1'},
              isDisabled && styles.disabledTextInput,
            ]}
            placeholderTextColor="#0D0C22"
            value={value}
            placeholder={placeholderText}
            onFocus={() => setIsOnFocus(true)}
            onBlur={() => {
              setIsOnFocus(false);
              onBlur?.();
            }}
            onChangeText={onChange}
            secureTextEntry={isTextSecure}
            editable={!isDisabled}
            keyboardType={keyboardType}
            maxLength={maxChar}
          />
        </View>
        {errorText && <Text style={styles.errorText}>{errorText}</Text>}
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Scale(10),
    flex: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderColor: '#5534E1',
    borderWidth: Scale(2),
    borderRadius: Scale(8),
    height: Scale(44),
  },
  textInput: {
    flex: 1,
    height: Scale(44),
    fontSize: Scale(14),
    fontWeight: '400',
    marginLeft: Scale(10),
    color: 'black',
    fontFamily: 'Inter',
  },
  eyeButton: {
    padding: Scale(10),
  },
  eyeStyle: {
    height: Scale(7),
    width: Scale(10),
    color: "black",
    right: Scale(3),
  },
  calendarIconStyle: {
    height: Scale(20),
    width: Scale(20),
    color: 'black',
    right: Scale(3),
  },
  errorText: {
    fontSize: Scale(12),
    marginLeft: Scale(10),
    color:'red',
    top: Scale(5),
  },
  disabledContainer: {
    backgroundColor: '#f0f0f0',
    borderColor: '#d0d0d0',
  },
  disabledTextInput: {
    color: 'black',
    opacity: 0.6,
  },
});

export default CommonTextInput;
