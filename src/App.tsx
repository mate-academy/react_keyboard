import React from 'react';

type State = {
  pressedKey: string;
};

type HandleKeyup  = (event: KeyboardEvent) => void;
export class App extends React.Component<{}, State> {
  state: Readonly<State> = {
    pressedKey: '',
  };

  handleKeyup : HandleKeyup  = event => {
    this.setState({ pressedKey: event.key });
  };

  componentDidMount(): void {
    document.addEventListener('keyup', this.handleKeyup );
  }

  componentWillUnmount(): void {
    document.removeEventListener('keyup', this.handleKeyup );
  }

  render() {
    const { pressedKey } = this.state;

    return (
      <div className="App">
        {pressedKey === '' ? (
          <p className="App__message">Nothing was pressed yet</p>
        ) : (
          <p className="App__message">{`The last pressed key is [${pressedKey}]`}</p>
        )}
      </div>
    );
  }
}
