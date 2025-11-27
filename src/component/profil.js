import {Component} from 'react';

class Profil extends Component{
    constructor(props){
        super(props)
        this.state= {
            count : 0
        }
    }
    
    componentDidMount(){
        setInterval(() => this.setState({count : this.state.count + 1}), 1000);
    }

    render(){
        return(
            <div>
                <h1>{this.state.count}</h1>
                <h2>Profil Component</h2>
                <h3>{this.props.Person.fullName}</h3>
                <h4>{this.props.Person.bio}</h4>
                <img src={this.props.Person.imgSrc} alt='Not Found'/>
                <h5>{this.props.Person.profession}</h5>
            </div>
        )
    }
}

export default Profil