import React, {useState} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Image,
  ViewStyle,
  TextStyle,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Scale from './Scale';
import { searchImage } from '../../../assets/assets';

interface Props {
  value: string;
  placeholderText: string;
  errorText?: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  imageStyle?: ViewStyle;
}

const CustomSearchBar: React.FC<Props> = ({
  value,
  placeholderText,
  onChange,
  onBlur,
  containerStyle,
  inputStyle,
  imageStyle,
}) => {
  const [isOnFocus, setIsOnFocus] = useState(false);
  const [text, setText] = useState(value);
  const handleTextChange = (inputText: string) => {
    setText(inputText); 
  };
  const handleChange = (event: {nativeEvent: {text: string}}) => {
    const inputText = event.nativeEvent.text; 
    setText(inputText);
    onChange(inputText);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{flex: 1}}>
      <View
        style={[
          styles.searchContainer,
          containerStyle,
          {
            borderColor: isOnFocus
              ? 'black'
              : 'grey',
          },
        ]}>
        <TextInput
          style={[styles.searchInput, inputStyle]}
          placeholderTextColor="#888"
          value={value}
          placeholder={placeholderText}
          onFocus={() => {
            setIsOnFocus(true);
          }}
          onBlur={() => {
            setIsOnFocus(false);
            if (onBlur) {
              onBlur();
            }
          }}
          onChange={handleChange}
        />
        <Image source={searchImage} style={[styles.searchImage, imageStyle]} />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: Scale(10),
    padding: Scale(2),
    height: Scale(48),
    marginTop: Scale(10),
    borderWidth: Scale(1),
  },
  searchInput: {
    color: '#0D0C22',
    fontSize: Scale(14),
    fontFamily: 'Montserrat-SemiBold',
    flex: 1,
    marginLeft: Scale(7),
    marginRight: Scale(35),
    left: Scale(10),
    width: '90%',
  },
  searchImage: {
    width: Scale(20),
    height: Scale(20),
    right: Scale(15),
  },
});

export default CustomSearchBar;
