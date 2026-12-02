
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageSourcePropType,
} from 'react-native';

import Scale from '../Common/Scale';

interface Props {
  mainImage: ImageSourcePropType;
  Title: string;
  SKU: string;
  status: string;
  price: number;
  category: string;
  currentStock: number,
  minimunStock: number,
  description: string
}

const ProductDetailCardView: React.FC<Props> = ({
  mainImage,
  Title,
  SKU,
  status,
  price,
  category,
  currentStock,
  minimunStock,
  description
}) => {
  const isInStock = status === 'in_stock';
  const isLowStock = status === 'low_stock';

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
    <View style= {{flex:1}}> 
    <View style={styles.container}>

      {/* Product Image */}
      <View style={styles.imageContainer}>
        <Image
          source={mainImage}
          style={styles.mainImgStyle}
          resizeMode="contain"
        />
      </View>

      {/* Product Information */}
      <View style={styles.detailsContainer}>

        <Text style={styles.titleTextStyle}>
          {Title}
        </Text>

        <Text style={styles.skuTextStyle}>
          SKU: {SKU}
        </Text>

        <Text style={styles.priceTextStyle}>
          ₹{price.toLocaleString('en-IN')}
        </Text>

        {/* Category and Stock Status */}
        <View style={styles.badgeContainer}>

          <View style={styles.categoryContainer}>
            <Text style={styles.categoryText}>
              {category}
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

        </View>
      </View>
    </View>
    <View style ={styles.stockView}>
        <View> 
        <Text style ={styles.StocksText}>Current Stock</Text>
        <Text style ={styles.StocksText}>{currentStock}</Text>
        </View>
        <View> 
        <Text style ={styles.StocksText}> Minimum Stock</Text>
        <Text style ={styles.StocksText}>{minimunStock}</Text>
        </View>
    </View>
    <View style ={styles.desc}> 
    <Text style ={styles.descText}>
{description}
    </Text>
    </View>
    </View>
  );
};

const styles = StyleSheet.create({

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: Scale(12),
    padding: Scale(12),
    marginVertical: Scale(8),
    marginHorizontal: Scale(4),
  },

  imageContainer: {
    width: Scale(120),
    height: Scale(140),
    backgroundColor: '#F8F8F8',
    borderRadius: Scale(10),
    alignItems: 'center',
    justifyContent: 'center',
  },

  mainImgStyle: {
    width: '90%',
    height: '90%',
  },

  detailsContainer: {
    flex: 1,
    marginLeft: Scale(14),
    justifyContent: 'center',
  },

  titleTextStyle: {
    color: '#171717',
    fontWeight: '700',
    fontSize: Scale(17),
  },

  skuTextStyle: {
    color: '#777777',
    fontWeight: '400',
    fontSize: Scale(13),
    marginTop: Scale(6),
  },

  priceTextStyle: {
    color: '#171717',
    fontWeight: '700',
    fontSize: Scale(20),
    marginTop: Scale(10),
  },

  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: Scale(10),
    gap: Scale(6),
  },

  categoryContainer: {
    paddingHorizontal: Scale(9),
    paddingVertical: Scale(6),
    borderRadius: Scale(20),
    backgroundColor: '#E3DFFD',
  },

  categoryText: {
    fontSize: Scale(10),
    fontWeight: '600',
    color: '#3600E1',
  },

  statusContainer: {
    paddingHorizontal: Scale(9),
    paddingVertical: Scale(6),
    borderRadius: Scale(20),
  },

  statusText: {
    fontSize: Scale(10),
    fontWeight: '700',
  },

  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Scale(12),
    flexWrap: 'wrap',
  },

  quantityLabel: {
    color: '#777777',
    fontSize: Scale(12),
  },

  quantityValue: {
    color: '#171717',
    fontSize: Scale(13),
    fontWeight: '700',
    marginLeft: Scale(5),
  },
  stockView: {
    flexDirection: 'row',
    backgroundColor: '#F0F2F8',
    width: "90%",
    justifyContent: 'space-around',
    alignItems: 'center',
    marginLeft: Scale(20),
    padding:Scale(5),
    borderRadius: Scale(10)
  },
  StocksText: {
    color: "black",
    fontWeight: "bold",
    fontSize: Scale(16),
    paddingVertical: Scale(5),
    textAlign: 'center'
  },
  desc: {
    marginTop: Scale(20),
        marginHorizontal: Scale(20)
  },
  descText: {
    color: "black",
    fontWeight: "600",
    fontSize: Scale(16),
    paddingVertical: Scale(5),

  }


});

export default ProductDetailCardView;
