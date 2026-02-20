import HomeContactSeFirstRow from "./HomeContactSeFirstRow";
import HomeContactSeSecondRow from "./HomeContactSeSecondRow";
const HomeContactSecondRow = ({handleInput, input}) => {
    return (
        <div className="form-one">
            {/* Select */}
            <HomeContactSeFirstRow handleInput={handleInput} input={input}/>

            {/* Phone */}
            <HomeContactSeSecondRow handleInput={handleInput} input={input}/>
        </div>
    )
}
export default HomeContactSecondRow;