import React from 'react';

export class App extends React.Component<{}, { lastPressedKey: string }> {
  state = {
    lastPressedKey: '',
  };

  handleKeyUp = (event: KeyboardEvent) => {
    this.setState({
      lastPressedKey: event.key,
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
      <div className="App">
        <p className="App__message">
          {this.state.lastPressedKey
            ? `The last pressed key is [${this.state.lastPressedKey}]`
            : `Nothing was pressed yet`}
        </p>
      </div>
    );
  }
}
