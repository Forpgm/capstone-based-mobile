import { SuccessResponse } from "./response.type";

export interface PublicSearchProps {
  updated_at: string;
  total_floor_area_m2: number;
  has_elevator: boolean;
  overtime_fee_policy: string;
  mall_type: string;
  management_fee_usd: number;
  mall_coordinates: string;
  operating_hours_weekday: string;
  website: string;
  opening_year: number;
  parking_car_spaces: number;
  motorbike_fee_vnd: number;
  has_escalator: boolean;
  number_of_floors: number;
  mall_information_id: string;
  has_loading_dock: boolean;
  mall_id: string;
  parking_motorbike_spaces: number;
  contact_phone: string;
  operating_hours_weekend: string;
  has_public_transport_access: boolean;
  contact_email: string;
  car_fee_vnd: number;
  mall_name: string;
  _score: number;
}

export type PublicSearchResponse = SuccessResponse<{
  updated_at: string;
  total_floor_area_m2: number;
  has_elevator: boolean;
  overtime_fee_policy: string;
  mall_type: string;
  management_fee_usd: number;
  mall_coordinates: string;
  operating_hours_weekday: string;
  website: string;
  opening_year: number;
  parking_car_spaces: number;
  motorbike_fee_vnd: number;
  has_escalator: boolean;
  number_of_floors: number;
  mall_information_id: string;
  has_loading_dock: boolean;
  mall_id: string;
  parking_motorbike_spaces: number;
  contact_phone: string;
  operating_hours_weekend: string;
  has_public_transport_access: boolean;
  contact_email: string;
  car_fee_vnd: number;
  mall_name: string;
  _score: number;
}>;
