class User{

    #id
    #email
    static users=[]

    constructor(name,id,email){
        this.name=name
        this.id=id
        this.email=email
        if(this.#email&&this.#id){
             User.users.push(this)
             console.log("Member created Successfully")
        }
    }

    set id(value){
        let flag= true
        for(const u of User.users){
            if(u.id==value){ 
                console.log("ID already Exists")
                flag= false
                break
            }
        }
        if(flag) this.#id=value
    }

    get id(){
        return this.#id
    }

    set email(value){
        let flag= true
        for(const u of User.users){
            if(u.email==value){ 
                console.log("Email already Exists")
                flag= false
                break
            }
        }
        if(flag) this.#email=value
    }

    get email(){
        return this.#email
    }

    role(){
        console.log("Role is User")
    }
}

class Princple extends User{

    constructor(name,id,email){
        super(name,id,email)
    }

    addTeacher(name,id,email,subject){
        new Teacher(name,id,email,subject)
    }

    addStudent(name,id,email){
        new Student(name,id,email)
    }
    
    remove(id){
        let flag=false
        for(let i=0;i<User.users.length;i++){
            if(User.users[i].id==id){
                User.users.splice(i,1)
                flag=true
                break
            }
        }
        if(flag) console.log("Member is deleted successfully")
        else console.log("Member does not exist")
    }

    list(){
        console.log(User.users)
    }

    role(){
        console.log("Can add new members, Can remove members, Can list all school members")
    }

}

class Teacher extends User{

    grades=[]

    constructor(name,id,email,subject){
        super(name,id,email)
        this.subject=subject
    }

    grade(name,grade){
        this.grades.push(
            {
                name:name,
                grade:grade
            }
        )
    }

    list(){
        console.log(this.grades)
    }

    role(){
        console.log("Can grade students, Can list all graded students")
    }
}

class Student extends User{

    subjects=[]

    constructor(name,id,email){
        super(name,id,email)
    }

    enroll(subject){
        this.subjects.push(subject)
    }

    list(){
        console.log(this.subjects)
    }

    role(){
        console.log("Student: Can enroll in a subject, Can view all enrolled subjects")
    }
}


const P = new Princple("Nada",1,"nada@gmail.com")
P.role()
P.addTeacher("Wael",2,"wael@gmail.com","Physics")
P.addStudent("Malak",3,"malak@gmail.com")

const T = new Teacher("Esraa",4,"esraa@gmail.com","Math")
T.role()
T.grade("Malak",60)
T.grade("Sama",50)
T.grade("Ahmed",57)
T.grade("Mariam",43)
T.list()

const S = new Student("Sama",5,"sama@gmail.com")
S.role()
S.enroll("English")
S.enroll("Physics")
S.list()

P.remove(3)


P.addStudent("Malak",5,"malak@gmail.com")
P.list()





