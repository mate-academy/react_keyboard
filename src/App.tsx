import { Component } from 'react';

interface State {
  pressedKey: string | null;
}

export class App extends Component<State> {
  state: State = {
    pressedKey: null,
  };

  handleKey = (event: KeyboardEvent) => {
    this.setState({ pressedKey: event.key });
  };

  componentDidMount(): void {
    window.addEventListener('keyup', this.handleKey);
  }

  componentWillUnmount(): void {
    window.removeEventListener('keyup', this.handleKey);
  }

  render() {
    return (
      <div className="App">
        <p className="App__message">
          {this.state.pressedKey === null
            ? 'Nothing was pressed yet'
            : `The last pressed key is [${this.state.pressedKey}]`}
        </p>
      </div>
    );
  }
}
