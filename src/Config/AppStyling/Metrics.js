import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const WIDTH = width < height ? width : height;
const HEIGHT = width < height ? height : width;

const BASE_WIDTH = 402;
const BASE_HEIGHT = 874;

const scale = size => (WIDTH / BASE_WIDTH) * size;
const verticalScale = size => (HEIGHT / BASE_HEIGHT) * size;

const moderateScale = (size, factor = 0.5) =>
  size + (scale(size) - size) * factor;
const moderateVerticalScale = (size, factor = 0.5) =>
  size + (verticalScale(size) - size) * factor;

const GRID_PADDING = moderateScale(20);
const BUTTON_WIDTH = scale(80);
const CATEGORY_COLUMN_COUNT = 3;

const CATEGORY_ITEM_WIDTH = Math.round(
  (WIDTH - GRID_PADDING * 2) / CATEGORY_COLUMN_COUNT,
);
const SCREEN_PADDING = 20;
const COLUMN_GAP = 12;
const TARGET_CARD_WIDTH = scale(WIDTH - SCREEN_PADDING * 2 - COLUMN_GAP) / 2;
const TARGET_CARD_HEIGHT =
  verticalScale(WIDTH - SCREEN_PADDING * 2 - COLUMN_GAP) / 2;
const PRODUCT_CARD_WIDTH = WIDTH * 0.7;
const PRODUCT_CARD_HEIGHT = WIDTH * 0.78;
const PRODUCT_IMAGE = (WIDTH - GRID_PADDING * 3 - scale(32)) / 3;
const PRODUCT_IMAGE_HEIGHT = (WIDTH - GRID_PADDING - scale(32)) / 3;
const PROFILE_PILL_WIDTH = (WIDTH - scale(52)) / 2;
const MAP_CONTAINER = verticalScale(HEIGHT * 0.35);
// console.log('Scale: ', scale(14));
// console.log('Vertical Scale: ', verticalScale(12));
// console.log('Moderate Scale: ', moderateScale(30));
// console.log('Moderate Vertical Scale: ', moderateVerticalScale(16));
// console.log('Width: ', WIDTH);
// console.log('Height: ', HEIGHT);

export const METRICS = {
  GRID_PADDING,
  BUTTON_WIDTH,
  PRODUCT_IMAGE,
  PRODUCT_IMAGE_HEIGHT,
  PRODUCT_CARD_WIDTH,
  PRODUCT_CARD_HEIGHT,
  WIDTH,
  HEIGHT,
  CATEGORY_COLUMN_COUNT,
  CATEGORY_ITEM_WIDTH,
  PROFILE_PILL_WIDTH,
  SCREEN_PADDING,
  COLUMN_GAP,
  TARGET_CARD_WIDTH,
  TARGET_CARD_HEIGHT,
  MAP_CONTAINER,

  scale,
  verticalScale,
  moderateScale,
  moderateVerticalScale,
};

console.log('Metrics: ', METRICS);
console.log('Target Height: ', TARGET_CARD_HEIGHT);
