
import React from 'react';
import {
  View,
  Text,
  ImageSourcePropType,
  StyleSheet,
  Image,
  GestureResponderEvent,
  TouchableOpacity,
} from 'react-native';

import Scale from '../Common/Scale';

interface Props {
  mainImage: ImageSourcePropType;
  Title: string;
  SKU: string;
  status: string;
  price: number;
onPress: (event: GestureResponderEvent) => void;
}

const ProductCardView: React.FC<Props> = ({
  mainImage,
  Title,
  SKU,
  status,
  price,
onPress
}) => {
  const isInStock = status === 'in_stock';
  const isLowStock = status === 'low_stock';
//   const isOutOfStock = status === 'Out of Stock';

  const statusColor = isInStock
    ? '#16A34A'
    : isLowStock
    ? '#D97706'
    : '#DC2626';

  const statusBackground = isInStock
    ? '#DCFCE7'
    : isLowStock
    ? '#FEF3C7'
    : '#FEE2E2';

  return (
    <TouchableOpacity onPress={onPress}
    style={styles.containerStyle}>

      <Image
        source={mainImage}
        style={styles.mainImageStyle}
        resizeMode="contain"
      />

      <View style={styles.detailsContainer}>
        <Text
          style={styles.titleStyle}
          numberOfLines={1}
        >
          {Title}
        </Text>

        <Text style={styles.skuStyle}>
          SKU: {SKU}
        </Text>
        <Text style={styles.skuStyle}>
         ₹{price}
        </Text>
      </View>
      <View
        style={[
          styles.statusContainer,
          { backgroundColor: statusBackground },
        ]}
      >
        <Text
          style={[
            styles.statusText,
            { color: statusColor },
          ]}
        >
          {status}
        </Text>
      </View>

    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Scale(6),
    marginVertical: Scale(6),
    backgroundColor: 'white',
    borderRadius: Scale(10),
    padding: Scale(12),

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
    elevation: 3,
  },

  mainImageStyle: {
    height: Scale(55),
    width: Scale(55),
    borderRadius: Scale(8),
    backgroundColor: '#F5F5F5',
  },

  detailsContainer: {
    flex: 1,
    marginLeft: Scale(12),
    marginRight: Scale(5),
    justifyContent: 'center',
  },

  titleStyle: {
    color: '#171717',
    fontWeight: 'bold',
    fontSize: Scale(14),
  },

  skuStyle: {
    color: '#737373',
    fontWeight: '500',
    fontSize: Scale(12),
    marginTop: Scale(5),
  },

  statusContainer: {
    paddingHorizontal: Scale(10),
    paddingVertical: Scale(6),
    borderRadius: Scale(20),
    alignSelf: 'center',
  },

  statusText: {
    fontSize: Scale(10),
    fontWeight: 'bold',
  },
});

export default ProductCardView;
