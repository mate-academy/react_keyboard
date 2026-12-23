import { Component } from 'react';
import { Output } from './Output';

type State = {
  pressedKey: string | null;
};

export class App extends Component<unknown, State> {
  state: State = {
    pressedKey: null,
  };

  componentDidMount(): void {
    document.addEventListener('keyup', this.handleKeyUp);
  }

  componentWillUnmount(): void {
    document.removeEventListener('keyup', this.handleKeyUp);
  }

  handleKeyUp = (event: KeyboardEvent): void => {
    this.setState({ pressedKey: event.key });
  };

  render() {
    return <Output pressedKey={this.state.pressedKey} />;
  }
}
