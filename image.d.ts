declare module "*.png" {            //(Here, we tell it to understand how to read image imports)
    const value: any;                  //That's how we tell
    export default value;
}
declare module "*.jpg" {
    const value: any;
    export default value;
}
declare module "*.jpeg" {
    const value: any;
    export default value;
}
declare module "*.svg" {
    const value: any;
    export default value;
}
declare module "*.gif" {
    const value: any;
    export default value;
}
