import TikTakTeo from "./TikTakTeo"
import TikTakTeoContext from "./TiKTakTeoContext"

export const TiKTakTeoApp = () => {
    return (
        <TikTakTeoContext>
              <TikTakTeo/>
        </TikTakTeoContext>
    )
}
export default TiKTakTeoApp;