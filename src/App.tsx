import React from 'react';

type State = {
  pressedKey: string;
}

export class App extends React.Component<{}, State> {
state: State = {
  pressedKey: '',
};

  hundleKeyUp = (event: KeyboardEvent) => {
    return this.setState({pressedKey: event.key});
  }

  componentDidMount() {
    document.addEventListener('keyup', this.hundleKeyUp)
    }

  componentWillUnmount(): void {
    document.removeEventListener('keyup', this.hundleKeyUp);
  }

  render() {

    return(
    this.state.pressedKey ?  
    <div className="App">
      <p className="App__message">The last pressed key is [{this.state.pressedKey}]</p>
    </div>
    :
    <div className="App">
      <p className="App__message">Nothing was pressed yet</p>
    </div>
    )
  }
}
