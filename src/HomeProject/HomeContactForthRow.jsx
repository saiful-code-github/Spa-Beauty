import { HomeContactInfo } from "./HomeContactInfo";

const HomeContactForthRow = ({handleInput, input}) => {
    return (
        <div className="form_group">
            <textarea
                id={HomeContactInfo[6].id}
                name={HomeContactInfo[6].id}
                value={input[HomeContactInfo[6].id || ""]}
                onChange={handleInput}
                placeholder={HomeContactInfo[6].placeholder}
                rows={5}
                className="formInput"
            ></textarea>
            <label htmlFor={HomeContactInfo[6].id} className="formFloating">
                {HomeContactInfo[6].placeholder}
            </label>
        </div>
    )
}
export default HomeContactForthRow;