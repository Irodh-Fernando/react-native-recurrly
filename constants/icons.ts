import home from "@/assets/icons/home.png";
import activity from "@/assets/icons/activity.png";
import add from "@/assets/icons/add.png";
import adobe from "@/assets/icons/adobe.png";
import back from "@/assets/icons/back.png";
import canva from "@/assets/icons/canva.png";
import claude from "@/assets/icons/claude.png";
import dropbox from "@/assets/icons/dropbox.png";
import figma from "@/assets/icons/figma.png";
import github from "@/assets/icons/github.png";
import logo from "@/assets/icons/logo.png";
import medium from "@/assets/icons/medium.png";
import menu from "@/assets/icons/menu.png";
import netflix from "@/assets/icons/netflix.png";
import notion from "@/assets/icons/notion.png";
import openai from "@/assets/icons/openai.png";
import plus from "@/assets/icons/plus.png";
import setting from "@/assets/icons/setting.png";
import spotify from "@/assets/icons/spotify.png";
import wallet from "@/assets/icons/wallet.png";



export const icons ={
    home,
    activity,
    add,
    adobe,
    back,
    canva,
    claude,
    dropbox,
    figma,
    github,
    logo,
    medium,
    menu,
    netflix,
    notion,
    openai,
    plus,
    setting,
    spotify,
    wallet
} as const;

export type IconKey = keyof typeof icons;


//We did that to ensure type safety throughout the icon type , easy use and keep all icons centralized
//But by default typescript doesn't know how to handle image imports
//That's why we create a image.d.ts file  d=decoration (Here, we tell it to understand how to read image imports)