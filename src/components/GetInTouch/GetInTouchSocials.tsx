import SocialButton from "@/components/ui/SocialButton";
import { contactSocials } from "@/data/socials";

export default function GetInTouchSocials() {
    return (
        // No desktop a coluna tem ~420px: ícones de 64px com gap de 20px fazem os 5 caberem numa linha.
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-4 py-10 md:gap-x-8 md:gap-y-8 lg:gap-x-5">
            {contactSocials.map((social) => (
                <SocialButton
                    key={social.name}
                    link={social.link}
                    iconPath={social.iconPath}
                    hoverIconPath={social.hoverIconPath}
                    name={social.name}
                    className="w-17 h-17 md:w-20 md:h-20 lg:w-16 lg:h-16 p-4"
                    imageClassName="w-8 h-8 md:w-10 md:h-10 lg:w-8 lg:h-8 transition"
                    imageWidth={32}
                    imageHeight={32}
                />
            ))}
        </div>
    );
}
