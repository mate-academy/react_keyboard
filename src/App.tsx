import { Component } from 'react';

export class App extends Component {
  state = {
    pressedKey: '',
  };

  handleKeyUp = (event: KeyboardEvent) => {
    this.setState({
      pressedKey: event.key,
    });
  };

  componentDidMount() {
    document.addEventListener('keyup', this.handleKeyUp);
  }

  componentWillUnmount() {
    document.removeEventListener('keyup', this.handleKeyUp);
  }

  render() {
    return (
      <div className="App__message">
        {this.state.pressedKey
          ? `The last pressed key is [${this.state.pressedKey}]`
          : 'Nothing was pressed yet'}
      </div>
    );
  }
}
