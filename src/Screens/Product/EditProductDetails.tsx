
import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  ProductFormValues,
  productSchema,
} from '../../Schemas/productSchema';

import { leftArrow } from '../../../assets/assets';
import AppHeader from '../../Components/Common/AppHeader';
import CommonButton from '../../Components/Common/CommonButton';
import Layout from '../../Components/Common/Layout';
import ProductFormField from '../../Components/Common/ProductFormField';
import Scale from '../../Components/Common/Scale';

import { useDispatch, useSelector } from 'react-redux';
import { updateProduct } from '../../Redux/Slices/productSlice';

const EditProductDetails = ({ route }: any) => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch<any>();

  const { productDetailsdata, updateProductLoader } =
    useSelector((state: any) => state.productSlice);

  // Get product passed from Product Details screen.
  const product = route.params?.product ?? productDetailsdata;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),

    defaultValues: {
      productName: '',
      sku: '',
      category: '',
      description: '',
      sellingPrice: '',
      currentStock: '',
      minimumStock: '',
    },

    mode: 'onChange',
    reValidateMode: 'onChange',
  });

  // Prepopulate form when product data is available.
  useEffect(() => {
    if (product) {
      reset({
        productName: product.name ?? '',
        sku: product.sku ?? '',
        category: product.category ?? '',
        description: product.description ?? '',
        sellingPrice: String(product.price ?? ''),
        currentStock: String(product.stock ?? ''),
        minimumStock: String(product.min_stock ?? ''),
      });
    }
  }, [product, reset]);

  const onSubmit = async (data: ProductFormValues) => {
    try {
      const payload = {
        product_id: product.id,

        data: {
          name: data.productName.trim(),
          sku: data.sku.trim(),
          description: data.description.trim(),
          category: data.category.trim(),
          price: Number(data.sellingPrice),
          image_url: product.image_url ?? '',
          stock: Number(data.currentStock),
          min_stock: Number(data.minimumStock),
        },
      };

      await dispatch(updateProduct(payload)).unwrap();

      Alert.alert(
        'Success',
        'Product updated successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    } catch (error: any) {
      console.log('Update Product Error:', error);

      Alert.alert(
        'Error',
        typeof error === 'string'
          ? error
          : 'Unable to update product.',
      );
    }
  };

  if (!product) {
    return (
      <Layout backgroundColor="white">
        <AppHeader
          HeaderText="Edit Product"
          leftImage={leftArrow}
          leftonPress={() => navigation.goBack()}
          isLeftImgRequired={true}
        />

        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#5534E1" />
          <Text style={styles.loaderText}>
            Loading product...
          </Text>
        </View>
      </Layout>
    );
  }

  return (
    <Layout backgroundColor="white">
      <AppHeader
        HeaderText="Edit Product"
        leftImage={leftArrow}
        leftonPress={() => navigation.goBack()}
        isLeftImgRequired={true}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.container}>

            <Text style={styles.sectionTitle}>
              Basic Information
            </Text>

            <ProductFormField
              control={control}
              name="productName"
              label="Product Name *"
              placeholder="Enter product name"
            />

            <ProductFormField
              control={control}
              name="sku"
              label="SKU *"
              placeholder="Enter SKU"
            />

            <ProductFormField
              control={control}
              name="category"
              label="Category *"
              placeholder="Enter category"
            />

            <ProductFormField
              control={control}
              name="description"
              label="Description"
              placeholder="Enter product description"
            />

            <ProductFormField
              control={control}
              name="sellingPrice"
              label="Selling Price *"
              placeholder="Enter selling price"
              keyboardType="decimal-pad"
            />

            <Text style={styles.sectionTitle}>
              Stock Information
            </Text>

            <ProductFormField
              control={control}
              name="currentStock"
              label="Current Stock *"
              placeholder="Enter current stock"
              keyboardType="number-pad"
            />

            <ProductFormField
              control={control}
              name="minimumStock"
              label="Minimum Stock *"
              placeholder="Enter minimum stock"
              keyboardType="number-pad"
            />

            <View style={styles.buttonContainer}>

              {updateProductLoader && (
                <ActivityIndicator
                  size="small"
                  color="#5534E1"
                  style={{ marginBottom: 10 }}
                />
              )}

              <CommonButton
                ButtonText={
                  updateProductLoader
                    ? 'Updating...'
                    : 'Update Product'
                }
                BackgroundColor="#5534E1"
                borderColor="#5534E1"
                textColor="white"
                isDisabled={updateProductLoader}
                onPress={handleSubmit(onSubmit)}
              />

            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Layout>
  );
};



const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: Scale(25),
  },
  container: {
    flex: 1,
    marginHorizontal: Scale(14),
    marginTop: Scale(20),
  },
  sectionTitle: {
    color: '#222222',
    fontSize: Scale(18),
    fontWeight: 'bold',
    marginBottom: Scale(16),
    marginTop: Scale(8),
  },

  buttonContainer: {
    marginTop: Scale(15),
    marginBottom: Scale(15),
  },


  loaderContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
},

loaderText: {
  marginTop: 10,
  fontSize: Scale(14),
  color: '#666',
},
});

export default EditProductDetails;
