
import React from 'react';
import {
  Text,
  GestureResponderEvent,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';
import Scale from '../Common/Scale';

interface Props {
  TopImage: ImageSourcePropType;
  Title: string;    
  AvailableQty: string | number;
  // onPress: (event: GestureResponderEvent) => void;
}

const HomeCard: React.FC<Props> = ({
  TopImage,
  Title,
  AvailableQty,
  // onPress,
}) => {

  const isOutOfStock = Title === 'Out of Stock';
  const isLowStock = Title === 'Low Stock';

  const quantityColor =
    isOutOfStock || isLowStock ? 'red' : 'black';

  return (
    <TouchableOpacity
      style={styles.containerStyle}
      activeOpacity={0.7}
    >
      <Image
        source={TopImage}
        style={styles.topImageStyle}
        resizeMode="contain"
      />

      <Text style={styles.titleStyle}>
        {Title}
      </Text>

      <Text
        style={[
          styles.availableQtyStyle,
          { color: quantityColor },
        ]}
      >
        {AvailableQty}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    flex: 1,
    margin: Scale(6),
    backgroundColor: 'white',
    borderRadius: Scale(10),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Scale(15),
  },

  topImageStyle: {
    height: Scale(40),
    width: Scale(40),
    marginBottom: Scale(10),
  },

  titleStyle: {
    color: 'black',
    fontWeight: '600',
    fontSize: Scale(14),
    textAlign: 'center',
  },

  availableQtyStyle: {
    fontWeight: 'bold',
    fontSize: Scale(24),
    marginTop: Scale(5),
  },
});

export default HomeCard;
