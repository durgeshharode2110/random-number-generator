import {Component} from 'react'

import './index.css'

class RandomNumberGenerator extends Component {
  state = {randomNum: 0}

  changeWithRandomNum = () => {
    const randomNum = Math.ceil(Math.random() * 100)
    this.setState({randomNum})
  }

  render() {
    const {randomNum} = this.state
    return (
      <div className="random-num-generate-bg">
        <div className="random-generate-card">
          <h1 className="random-number-heading">Random number</h1>
          <p className="desc">
            Generate a random number in the range of 0 to 100
          </p>
          <button
            className="generate-btn"
            type="button"
            onClick={this.changeWithRandomNum}
          >
            Generate
          </button>
          <p className="showNum">{randomNum}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator
