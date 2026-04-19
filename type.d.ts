import {ImageSourcePropType} from "react-native";

declare global {
    interface TabIconProps {
        focused: boolean;
        icon: ImageSourcePropType;
    }
}

export {};

//This is where we can declare all the other types starting with the images
