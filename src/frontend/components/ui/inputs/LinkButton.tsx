import NavigationLink, { type NavigationLinkProps } from '../elements/NavigationLink';
import { ButtonContent, buttonClassName, type ButtonAppearance } from './Button';

// Navigates but looks like a `Button`, so it stays a real link for new tabs, history, and screen readers.
export default function LinkButton({icon, filled, wide, simple, iconOnly, danger, children, className, ...props}: NavigationLinkProps & ButtonAppearance) {
    return (
        <NavigationLink {...props} className={buttonClassName({filled, wide, simple, iconOnly, danger}, className)}>
            <ButtonContent icon={icon} iconOnly={iconOnly}>{children}</ButtonContent>
        </NavigationLink>
    );
}
