import React from 'react';
import {View, Text, StyleSheet, KeyboardTypeOptions} from 'react-native';
import {Control, Controller, FieldPath} from 'react-hook-form';
import { ProductFormValues } from '../../Schemas/productSchema';
import CommonTextInput from './CommonTextInput';
import Scale from './Scale';



interface Props {
  control: Control<ProductFormValues>;
  name: FieldPath<ProductFormValues>;
  label: string;
  placeholder: string;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
}

const ProductFormField = ({
  control,
  name,
  label,
  placeholder,
  keyboardType = 'default',
}: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <Controller
        control={control}
        name={name}
        render={({field: {onChange, onBlur, value}, fieldState: {error}}) => (
          <>
            <CommonTextInput
              isDisabled={false}
              value={value}
              placeholderText={placeholder}
              onChange={onChange}
              secureTextEntry={false}
              keyboardType={keyboardType}
            />

            {error?.message ? (
              <Text style={styles.errorText}>{error.message}</Text>
            ) : null}
          </>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Scale(16),
  },
  label: {
    color: '#333333',
    fontSize: Scale(14),
    fontWeight: '600',
    marginBottom: Scale(8),
  },
  errorText: {
    color: '#DC2626',
    fontSize: Scale(12),
    marginTop: Scale(5),
  },
});

export default ProductFormField;