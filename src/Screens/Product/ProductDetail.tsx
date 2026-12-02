import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';

import AppHeader from '../../Components/Common/AppHeader';
import Layout from '../../Components/Common/Layout';
import Scale from '../../Components/Common/Scale';
import { useNavigation } from '@react-navigation/native';

import ProductDetailCardView from '../../Components/Products/ProductDetailCardView';

import { leftArrow } from '../../../assets/assets';

import InventoryHistoryCard from '../../Components/Products/InventoryHistoryCard';
import CommonButton from '../../Components/Common/CommonButton';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteProduct,
  getProductDetails,
  getProductHistory,
} from '../../Redux/Slices/productSlice';

const ProductDetail = ({ route }: any) => {
  const navigation = useNavigation<any>();

  const dispatch = useDispatch();
  const {
    productDetailsdata,
    productDetailsLoader,
    productHistoryData,
    productHistoryLoader,
  } = useSelector((state: any) => state.productSlice);
  const { productId } = route.params;

  useEffect(() => {
    dispatch(
      getProductDetails({
        product_id: productId,
      }),
    );
  }, [productId, dispatch]);
  useEffect(() => {
    dispatch(
      getProductHistory({
        product_id: productId,
        skip: 0,
        limit: 100,
      }),
    );
  }, [productId, dispatch]);

  const deleteFunction = () => {
    Alert.alert('Delete?', 'Are you sure you want to delete?', [
      {
        text: 'OK',
        onPress: async () => {
          try {
            await dispatch(
              deleteProduct({
                product_id: productId,
              }),
            ).unwrap();

            Alert.alert('Success', 'Product deleted successfully');

            navigation.navigate('BottomNavigation');
          } catch (error: any) {
            console.log('Delete Product API error:', error);

            Alert.alert('Error', error || 'Failed to delete product');
          }
        },
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ]);
  };

  // Inventory History Render
  const inventoryHistoryRender = ({ item }: any) => {
    return (
      <InventoryHistoryCard
        status={item.adjustment_type}
        updatedQty={item.quantity}
        prevQty={item.previous_stock}
        currentQty={item.resulting_stock}
        date={item.created_at}
        time={item.time}
      />
    );
  };

  if (productDetailsLoader) {
    return (
      <Layout backgroundColor="white">
        <AppHeader
          HeaderText="Product details"
          leftImage={leftArrow}
          leftonPress={() => navigation.goBack()}
          isLeftImgRequired={true}
        />

        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#5534E1" />
          <Text style={styles.loaderText}>Loading product details...</Text>
        </View>
      </Layout>
    );
  }

  if (!productDetailsdata) {
    return (
      <Layout backgroundColor="white">
        <AppHeader
          HeaderText="Product details"
          leftImage={leftArrow}
          leftonPress={() => navigation.goBack()}
          isLeftImgRequired={true}
        />

        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Product not found</Text>
        </View>
      </Layout>
    );
  }

  return (
    <Layout backgroundColor="white">
      <AppHeader
        HeaderText="Product details"
        leftImage={leftArrow}
        leftonPress={() => navigation.goBack()}
        isLeftImgRequired={true}
      />

      <View style={styles.container}>
        <FlatList
          data={productHistoryData}
          renderItem={inventoryHistoryRender}
          keyExtractor={(item: any) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View>
              <ProductDetailCardView
                mainImage={productDetailsdata.image_url}
                Title={productDetailsdata.name}
                SKU={productDetailsdata.sku}
                status={productDetailsdata.stock_status}
                price={productDetailsdata.price}
                category={productDetailsdata.category}
                currentStock={productDetailsdata.stock}
                minimunStock={productDetailsdata.min_stock}
                description={productDetailsdata.description}
              />

              <View style={styles.historyHeader}>
                <Text style={styles.inventoryTitle}>Inventory History</Text>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('InventoryHistory', {
                      productId: productId,
                    })
                  }
                >
                  <Text style={styles.historyCount}>View All</Text>
                </TouchableOpacity>
              </View>
            </View>
          }
          ListEmptyComponent={
            productHistoryLoader ? (
              <View style={styles.historyLoaderContainer}>
                <ActivityIndicator size="small" color="#5534E1" />
                <Text style={styles.loaderText}>
                  Loading inventory history...
                </Text>
              </View>
            ) : (
              <View style={styles.emptyHistoryContainer}>
                <Text style={styles.emptyHistoryText}>
                  No inventory history available
                </Text>
              </View>
            )
          }
        />
        <View style={styles.buttonHolderView}>
          <CommonButton
            ButtonText={'Edit Product'}
            BackgroundColor={'#5534E1'}
            borderColor={'#5534E1'}
            textColor={'white'}
           onPress={() =>
  navigation.navigate('EditProductDetails', {
    product: productDetailsdata,
  })
}
          />
          <CommonButton
            ButtonText={'Delete Product'}
            BackgroundColor={'red'}
            borderColor={'red'}
            textColor={'white'}
            onPress={() => deleteFunction()}
          />
        </View>
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: Scale(14),
  },

  listContent: {
    paddingBottom: Scale(25),
  },

  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Scale(25),
    marginBottom: Scale(10),
  },

  inventoryTitle: {
    color: '#171717',
    fontWeight: '700',
    fontSize: Scale(19),
  },

  historyCount: {
    color: 'red',
    fontSize: Scale(14),
    fontWeight: '500',
    marginRight: Scale(20),
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyText: {
    color: '#777777',
    fontSize: Scale(15),
    fontWeight: '500',
  },

  emptyHistoryContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Scale(30),
  },

  emptyHistoryText: {
    color: '#999999',
    fontSize: Scale(14),
    fontWeight: '500',
  },
  buttonHolderView: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: Scale(20),
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  historyLoaderContainer: {
    paddingVertical: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loaderText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
});

export default ProductDetail;
