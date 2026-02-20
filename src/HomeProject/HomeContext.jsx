import { createContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
export const HomeDataContext = createContext();
import AOS from 'aos';
import 'aos/dist/aos.css';
const HomeContext = ({ children }) => {
    const [visible, setVisible] = useState(false);
    const [input, setInput] = useState({
        name: "",
        email: "",
        number: "",
        service: "",
        date: "",
        time: "",
        message: ""
    });
    const [newInput, setNewInput] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [isScroll, setIsScroll] = useState(false);
    const [nav, setNav] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const handleInput = (e) => {
        const { name, value } = e.target;
        setInput((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const { name, email, number, message, service, date, time } = input;
        if (
            !name?.trim() ||
            !email?.trim() ||
            !number?.trim() ||
            !message?.trim() ||
            !service ||
            !date ||
            !time
        ) {
            return alert("Please fill all inputs");
        }

        console.log("Submitted Data:", input);

        setInput({
            name: "",
            email: "",
            number: "",
            service: "",
            date: "",
            time: "",
            message: ""
        });
    };
    const handleNewChange = (e) => {
        const {name, value} = e.target;
        setNewInput((prev)=>({
            ...prev,
            [name] : value
        }))
    }
    const handleNewSubmit = (e) => {
         e.preventDefault();
         const {name, email, message} = newInput;
         if(!name?.trim() || !email?.trim() || !message?.trim()){
            return alert("please fill the all input")
         }
         console.log("submited", newInput);
         setNewInput({
            name: "",
            email: "",
            message: ""
         })
    }
    const handleScroll = () => {
         window.scrollTo({
             behavior: "smooth",
             top:0
         })
    }
    const handleToptoBottom = () => {
          if(document?.body?.scrollTop || document?.documentElement?.scrollTop > 100) {
               setIsScroll(true)
          }else{
            setIsScroll(false)
          }
    }
    const headerScroll = () => {
         if(document?.body?.scrollTop || document?.documentElement?.scrollTop > 50){
            setNav(true)
         }else{
            setNav(false)
         }
    }
    useEffect(()=>{
         window.addEventListener('scroll', handleToptoBottom);
         return () => window.removeEventListener("scroll", handleToptoBottom);
    },[]);
    useEffect(()=>{
         window.addEventListener('scroll', headerScroll);
         return () => window.removeEventListener("scroll", headerScroll)
    },[])
    useEffect(()=>{
      AOS.init({
       once: false,
      });
    },[])
    const handleToggle = (e, sectionId) => {
          e.preventDefault();
          setVisible(false);
          if(window.location.pathname !== "/"){
              navigate("/");
              setTimeout(()=>{
                 const section = document.getElementById(sectionId);
                 if(section){
                     section.scrollIntoView({behavior: "smooth", block: "start"});
                 }
              },300);
          }else{
                const section = document.getElementById(sectionId);
                if(section){
                    section.scrollIntoView({behavior: "smooth", block: "start"});
                }
                }
        }
    return (
        <HomeDataContext.Provider value={{ visible, setVisible, input, handleInput, handleSubmit, newInput, handleNewChange, handleNewSubmit, handleScroll, isScroll, nav, handleToggle }}>
            {children}
        </HomeDataContext.Provider>
    )
}
export default HomeContext;