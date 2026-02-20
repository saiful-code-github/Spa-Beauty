const ButtonComponents = ({type="button", text, className="", onClick, style, disabled}) => {
    return(
        <button type={type} disabled={disabled}  onClick={onClick} className={`mt-3 ${className}`} style={style}>{text}</button>
    )
}
export default ButtonComponents;