import { View, StyleSheet, ScrollView, Text, Image, FlatList } from 'react-native';
import Layout from '../../Components/Common/Layout';
import AppHeader from '../../Components/Common/AppHeader';
import Scale from '../../Components/Common/Scale';
import { leftArrow, stock } from '../../../assets/assets';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { mockDataStockHistory } from '../../Utils/mockData';
import InventoryHistoryCard from '../../Components/Products/InventoryHistoryCard';
import { useDispatch, useSelector } from 'react-redux';

const InventoryHistory = ({route}: any) => {
  const navigation = useNavigation();

    const { productId } = route?.params;
    const dispatch = useDispatch()
    const {
  productHistoryData,
  productHistoryLoader,
  currentStock
} = useSelector((state: any) => state.productSlice);

   const productStockHistory = mockDataStockHistory.filter(
      item => item.productId === productId,
    );

    const historyRender =({item}:any) => {
        return (
            <View style ={{marginTop: Scale(20)}}>
                 <InventoryHistoryCard
        status={item.adjustment_type}
        updatedQty={item.quantity}
        prevQty={item.previous_stock}
        currentQty={item.resulting_stock}
        date={item.created_at}
        time={item.time}

      />
            </View>
        )
    }
  return (
    <Layout backgroundColor="white">
      <AppHeader
        HeaderText={'Inventory History'}
        isLeftImgRequired
        leftImage={leftArrow}
        leftonPress={() => navigation.goBack()}
      />
      <ScrollView>
        <View style={styles.container}>
          <View style={styles.stockView}>
            <Image source={stock} style={styles.stockImg} />
            <View>
              <Text style={styles.currentStockText}>Current Stock</Text>

              <Text style={styles.currentStockText}>{currentStock}</Text>
            </View>
          </View>
        </View>
        <View>
            <FlatList
            data={productHistoryData}
            renderItem={historyRender}
            keyExtractor={(item: any) => item.id.toString()}
            ListEmptyComponent={
                       <View style={styles.emptyHistoryContainer}>
                         <Text style={styles.emptyHistoryText}>
                           No inventory history available
                         </Text>
                       </View>
                     }
            />

        </View>
      </ScrollView>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: Scale(14),
    marginTop: Scale(20),
  },
  stockView: {
    marginTop: Scale(20),
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: '#F4F3FF',
    padding: Scale(20),
    borderRadius: Scale(10),
  },
  stockImg: {
    height: Scale(50),
    width: Scale(50),
    marginHorizontal: Scale(20),
  },
  currentStockText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: Scale(26),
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
});

export default InventoryHistory;
