import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';

import Layout from '../../Components/Common/Layout';
import Scale from '../../Components/Common/Scale';
import ProductCardView from '../../Components/Products/ProductCardView';
import { useNavigation } from '@react-navigation/native';
import AppHeader from '../../Components/Common/AppHeader';
import CustomSearchBar from '../../Components/Common/CustomSearchBar';
import { filter, plus, sort } from '../../../assets/assets';
import { useDispatch, useSelector } from 'react-redux';
import { getAllProductList } from '../../Redux/Slices/productSlice';
// import { RootState } from '../../Redux/store';

type FilterType = 'All' | 'in_stock' | 'out_of_stock' | 'low_stock';

type SortType =
  | 'Name: A to Z'
  | 'Name: Z to A'
  | 'Price: Low to High'
  | 'Price: High to Low';

const Product = () => {
  const navigation = useNavigation();

  const [searchValue, setSearchValue] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('All');
  const [selectedSort, setSelectedSort] = useState<SortType>('Name: A to Z');

  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useDispatch();

  const products = useSelector(
    (state: RootState) => state.productSlice.productDatas ?? [],
  );
  const { ProductListLoader } = useSelector(
    (state: RootState) => state.productSlice,
  );

  useEffect(() => {
    dispatch(getAllProductList());
  }, [dispatch]);

  const onRefresh = async () => {
    setRefreshing(true);

    try {
      await dispatch(getAllProductList() as any).unwrap();
    } catch (error) {
      console.log('Product refresh failed:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [sortModalVisible, setSortModalVisible] = useState(false);

  const filteredProducts = useMemo(() => {
    let filteredData = [...products];

    const searchText = searchValue.trim().toLowerCase();

    // Search
    if (searchText) {
      filteredData = filteredData.filter(
        (item: any) =>
          item.name?.toLowerCase().includes(searchText) ||
          item.sku?.toLowerCase().includes(searchText),
      );
    }

    // Filter by stock status
    if (selectedFilter !== 'All') {
      filteredData = filteredData.filter(
        (item: any) =>
          item.stock_status?.toLowerCase() === selectedFilter.toLowerCase(),
      );
    }

    // Sort
    filteredData.sort((a: any, b: any) => {
      switch (selectedSort) {
        case 'Name: A to Z':
          return (a.name ?? '').localeCompare(b.name ?? '');

        case 'Name: Z to A':
          return (b.name ?? '').localeCompare(a.name ?? '');

        case 'Price: Low to High':
          return Number(a.price ?? 0) - Number(b.price ?? 0);

        case 'Price: High to Low':
          return Number(b.price ?? 0) - Number(a.price ?? 0);

        default:
          return 0;
      }
    });

    return filteredData;
  }, [products, searchValue, selectedFilter, selectedSort]);

  const productRenderItems = ({ item }: any) => {
    return (
      <ProductCardView
        mainImage={item.mainImage}
        Title={item.name}
        SKU={item.sku}
        status={item.stock_status}
        price={item.price}
        onPress={() =>
          navigation.navigate('ProductDetail', {
            productId: item.id,
          })
        }
      />
    );
  };

  const filterOptions: FilterType[] = [
    'All',
    'in_stock',
    'out_of_stock',
    'low_stock',
  ];

  const sortOptions: SortType[] = [
    'Name: A to Z',
    'Name: Z to A',
    'Price: Low to High',
    'Price: High to Low',
  ];

  return (
    <Layout backgroundColor="white">
      <View style={styles.screenContainer}>
        <AppHeader HeaderText="Products" />

        <TouchableOpacity
          onPress={() => navigation.navigate('AddProduct')}
          style={styles.AddProductStyle}
        >
          <Image source={plus} style={styles.addIconStyle} />
          <Text style={styles.addText}>Add Products</Text>
        </TouchableOpacity>

        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <CustomSearchBar
              value={searchValue}
              placeholderText="Search by name or SKU"
              onChange={(value: string) => setSearchValue(value)}
            />
          </View>

          <TouchableOpacity onPress={() => setFilterModalVisible(true)}>
            <Image source={filter} style={styles.filterIconStyle} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setSortModalVisible(true)}>
            <Image source={sort} style={styles.sortIconStyle} />
          </TouchableOpacity>
        </View>

        <View style={styles.listContainer}>
          {ProductListLoader && !refreshing ? (
            <View style={styles.loaderContainer}>
              <ActivityIndicator size="large" color="#2563EB" />
              <Text style={styles.loaderText}>Loading products...</Text>
            </View>
          ) : (
            <FlatList
              data={filteredProducts}
              renderItem={productRenderItems}
              keyExtractor={(item: any) => item.id.toString()}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={[
                styles.listContent,
                filteredProducts.length === 0 && {
                  flexGrow: 1,
                },
              ]}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  colors={['#2563EB']}
                  tintColor="#2563EB"
                />
              }
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>No products found</Text>
                </View>
              }
            />
          )}
        </View>

        <Modal
          visible={filterModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setFilterModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setFilterModalVisible(false)}
          >
            <TouchableOpacity
              activeOpacity={1}
              style={styles.modalContainer}
              onPress={() => {}}
            >
              <Text style={styles.modalTitle}>Filter Products</Text>

              {filterOptions.map(option => {
                const isSelected = selectedFilter === option;

                return (
                  <TouchableOpacity
                    key={option}
                    style={styles.optionRow}
                    onPress={() => {
                      setSelectedFilter(option);
                      setFilterModalVisible(false);
                    }}
                  >
                    <Text style={styles.optionText}>{option}</Text>

                    <View style={styles.radioOuter}>
                      {isSelected && <View style={styles.radioInner} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>

        <Modal
          visible={sortModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setSortModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setSortModalVisible(false)}
          >
            <TouchableOpacity
              activeOpacity={1}
              style={styles.modalContainer}
              onPress={() => {}}
            >
              <Text style={styles.modalTitle}>Sort Products</Text>

              {sortOptions.map(option => {
                const isSelected = selectedSort === option;

                return (
                  <TouchableOpacity
                    key={option}
                    style={styles.optionRow}
                    onPress={() => {
                      setSelectedSort(option);
                      setSortModalVisible(false);
                    }}
                  >
                    <Text style={styles.optionText}>{option}</Text>

                    <View style={styles.radioOuter}>
                      {isSelected && <View style={styles.radioInner} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>
      </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },

  searchContainer: {
    marginHorizontal: Scale(14),
    marginTop: Scale(15),
    marginBottom: Scale(10),
    zIndex: 1,
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
  },

  searchBar: {
    flex: 1,
  },

  listContainer: {
    flex: 1,
    marginHorizontal: Scale(14),
    marginTop: Scale(30),
  },

  listContent: {
    paddingBottom: Scale(20),
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Scale(40),
  },

  emptyText: {
    color: '#888888',
    fontSize: Scale(14),
    fontWeight: '500',
  },

  filterIconStyle: {
    height: Scale(25),
    width: Scale(25),
    marginHorizontal: Scale(10),
    marginTop: Scale(20),
  },

  sortIconStyle: {
    height: Scale(25),
    width: Scale(25),
    marginHorizontal: Scale(10),
    marginTop: Scale(20),
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Scale(25),
  },

  modalContainer: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: Scale(12),
    padding: Scale(18),
    elevation: 5,
  },

  modalTitle: {
    fontSize: Scale(18),
    fontWeight: '700',
    color: '#222222',
    marginBottom: Scale(15),
  },

  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Scale(13),
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E5E5',
  },

  optionText: {
    fontSize: Scale(15),
    color: '#333333',
    fontWeight: '500',
  },

  radioOuter: {
    width: Scale(20),
    height: Scale(20),
    borderRadius: Scale(10),
    borderWidth: 1.5,
    borderColor: '#777777',
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioInner: {
    width: Scale(10),
    height: Scale(10),
    borderRadius: Scale(5),
    backgroundColor: '#2563EB',
  },
  addIconStyle: {
    height: Scale(25),
    width: Scale(25),
    marginHorizontal: Scale(10),
  },
  AddProductStyle: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: Scale(40),
    justifyContent: 'center',
    borderRadius: Scale(10),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
    paddingVertical: Scale(15),
    backgroundColor: 'white',
    marginHorizontal: Scale(14),
    borderColor: 'black',
    borderWidth: 0.5,
  },
  addText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: Scale(16),
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loaderText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
});

export default Product;
