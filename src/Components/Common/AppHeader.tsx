
import React from 'react';
import {
  GestureResponderEvent,
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import Scale from './Scale';

interface Props {
  HeaderText: string;
  leftonPress?: (event: GestureResponderEvent) => void;
  leftImage?: ImageSourcePropType;
  isLeftImgRequired?: boolean;
}

const AppHeader: React.FC<Props> = ({
  HeaderText,
  leftonPress,
  leftImage,
  isLeftImgRequired = false,
}) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.leftContainer}>
        {isLeftImgRequired && (
          <TouchableOpacity
            style={styles.leftImageStyle}
            onPress={leftonPress}
            activeOpacity={0.7}
          >
            {leftImage && (
              <Image
                source={leftImage}
                resizeMode="contain"
                style={styles.leftImageSize}
              />
            )}
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.headerTextStyle}>
        {HeaderText}
      </Text>
      <View style={styles.rightContainer} />

    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    marginTop: Scale(10),
    flexDirection: 'row',
    backgroundColor: 'white',
    // borderRadius: Scale(10),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Scale(10),
    paddingVertical: Scale(15),
  },

  leftContainer: {
    width: Scale(40),
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  leftImageStyle: {
    backgroundColor: 'white',
    height: Scale(33),
    width: Scale(33),
    alignItems: 'center',
    justifyContent: 'center',
  },

  leftImageSize: {
    height: Scale(20),
    width: Scale(20),
  },

  headerTextStyle: {
    flex: 1,
    textAlign: 'center',
    fontSize: Scale(18),
    fontWeight: '600',
    color: 'black',
  },

  rightContainer: {
    width: Scale(40),
  },
});

export default AppHeader;
