import { Dimensions } from "react-native";
import { Item } from "../store/cartStore";

export const { width, height } = Dimensions.get('window');
export const responsiveWidth = (percent: number) => (width * percent) / 100;
export const responsiveHeight = (percent: number) => (height * percent) / 100;
export const responsiveFontSize = (size: number) => {
  const standardScreenHeight = 680;
  const scale = height / standardScreenHeight;
  return Math.round(size * scale);
};

export const generateData = (start: number, count: number): Item[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: start + i,
    title: `Product #${start + i + 1}`,
  }));
};

