import { HomeContactInfo } from "./HomeContactInfo";

const HomeContactSeSecondRow = ({handleInput, input}) => {
    return (
        <div className="form_group">
            <input
                type={HomeContactInfo[3].type}
                id={HomeContactInfo[3].id}
                name={HomeContactInfo[3].id}
                value={input[HomeContactInfo[3].id || ""]}
                onChange={handleInput}
                placeholder={HomeContactInfo[3].placeholder}
                className="formInput"
            />
            <label htmlFor={HomeContactInfo[3].id} className="formFloating">
                {HomeContactInfo[3].placeholder}
            </label>
        </div>
    )
}
export default HomeContactSeSecondRow;