
import Button from "./Button";

const IconButton = ({
  icon,
  label,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) => {
  return (
    <Button
      variant={variant}
      size={size}
      aria-label={label}
      title={label}
      className={`!h-10 !w-10 !min-h-0 !p-0 ${className}`}
      {...props}
    >
      {icon}
    </Button>
  );
};

export default IconButton;
