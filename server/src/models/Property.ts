import { AppDataSource } from '../config/dataSource.js';
import Property from '../entities/Property.js';
import { PropertyStatus } from '../entities/Property.js';
import { Property as PropertyType } from '../types/index.js';

const convertEntityToType = (entity: Property): PropertyType => {
  return {
    id: entity.id,
    user_id: entity.user_id,
    property_name: entity.property_name,
    address: entity.address,
    city: entity.city,
    country: entity.country,
    post_code: entity.post_code,
    property_reference: entity.property_reference,
    property_value: entity.property_value,
    property_type: entity.property_type,
    access_property: entity.access_property,
    property_status: entity.property_status as 'Sale' | 'Let',
    dimension: entity.dimension,
    bedrooms: entity.bedrooms,
    bathrooms: entity.bathrooms,
    floors: entity.floors,
    parking: entity.parking,
    garden: entity.garden,
    garage: entity.garage,
    marketing_percentage: entity.marketing_percentage,
    compliance_percentage: entity.compliance_percentage,
    image_url: entity.image_url,
  };
};

export const getAllProperties = async (userId: number): Promise<PropertyType[]> => {
  const propertyRepository = AppDataSource.getRepository(Property);
  
  const properties = await propertyRepository.find({
    where: { user_id: userId },
    order: { created_at: 'DESC' },
  });

  return properties.map(convertEntityToType);
};

export const getPropertyById = async (id: number, userId: number): Promise<PropertyType | null> => {
  const propertyRepository = AppDataSource.getRepository(Property);
  
  const property = await propertyRepository.findOne({
    where: { id, user_id: userId },
  });

  if (!property) {
    return null;
  }

  return convertEntityToType(property);
};

export const createProperty = async (property: Omit<PropertyType, 'id' | 'created_at' | 'updated_at'>): Promise<PropertyType> => {
  const propertyRepository = AppDataSource.getRepository(Property);
  
  const newProperty = propertyRepository.create({
    user_id: property.user_id,
    property_name: property.property_name,
    address: property.address,
    city: property.city,
    country: property.country,
    post_code: property.post_code,
    property_reference: property.property_reference,
    property_value: property.property_value,
    property_type: property.property_type,
    access_property: property.access_property,
    property_status: property.property_status === 'Sale' ? PropertyStatus.SALE : PropertyStatus.LET,
    dimension: property.dimension,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    floors: property.floors,
    parking: property.parking,
    garden: property.garden,
    garage: property.garage,
    marketing_percentage: property.marketing_percentage,
    compliance_percentage: property.compliance_percentage,
    image_url: property.image_url,
  });

  const savedProperty = await propertyRepository.save(newProperty);
  return convertEntityToType(savedProperty);
};

