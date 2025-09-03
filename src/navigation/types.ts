export type BottomTabParamList = {
	Home: undefined;
	Users: undefined;
	Cart: undefined;
};

export type RootStackParamList = {
	BottomTab?: {
		screen: keyof BottomTabParamList;
	};
	Profile: undefined;
};