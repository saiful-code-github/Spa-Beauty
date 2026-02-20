import { HomeContactInfo } from "./HomeContactInfo";

const HomeContactSeFirstRow = ({handleInput, input}) => {
    return (
        <div className="form_group">
            <select
                id="service"
                name="service"
                className="formInput"
                value={input[HomeContactInfo[2].id]}
                onChange={handleInput}
            >
                <option value="" disabled>
                    Select Service
                </option>

                {HomeContactInfo[2].options.map((opt, index) => (
                    <option key={index} value={opt.value}>
                        {opt.text}
                    </option>
                ))}
            </select>
        </div>
    )
}
export default HomeContactSeFirstRow;