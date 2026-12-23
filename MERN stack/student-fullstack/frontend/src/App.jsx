import StudentInfo from "./components/StudentInfo.jsx";
function App(){
    retutn (
        <>
        <StudentInfo
        name="Raja"
        age={22}
        course="SE"
        />
        
        <StudentInfo
        name="Kumar"
        age={20}
        course="IT"
        />
        </>

    );
}

export default StudentInfo;