import {
  View,
  Text,
  TouchableOpacity,
  GestureResponderEvent,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import React from 'react';
import Scale from './Scale';

interface Props {
  ButtonText: string;
  BackgroundColor: string;
  borderColor: string;
  style?: object;
  textColor: string;
  onPress: (event: GestureResponderEvent) => void;
  isDisabled?: boolean;
  opacity?: any;
  display?: any;
  loading?: boolean;
  buttonWidth?: any;
}

const CommonButton: React.FC<Props> = ({
  ButtonText,
  BackgroundColor,
  borderColor,
  style,
  textColor,
  onPress,
  isDisabled,
  opacity,
  display,
  loading, 
  buttonWidth,
}) => {
  return (
    <View style={style}>
      <TouchableOpacity
        style={[
          styles.buttonStyle,
          {
            backgroundColor: BackgroundColor,
            borderColor: borderColor,
            opacity: opacity,
            display: display,
            width: buttonWidth != undefined ? Scale(buttonWidth) : Scale(165),
          },
        ]}
        onPress={onPress}
        disabled={isDisabled}>
        {loading ? (
          <ActivityIndicator color={textColor} />
        ) : (
          <Text style={[styles.buttonText, {color: textColor}]}>
            {ButtonText}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonStyle: {
    height: Scale(41),
    width: Scale(170),
    borderWidth: 1,
    borderRadius: Scale(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    textAlign: 'center',
    fontSize: Scale(14),
    fontWeight: '500',
    paddingHorizontal: Scale(10),
  },
});

export default CommonButton;
