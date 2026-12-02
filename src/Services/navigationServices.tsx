
let navigationRef = null;

export const setNavigation = ({navigation}: any) => {
  navigationRef = navigation;
};

export const getNavigation = () => {
  return navigationRef;
};
