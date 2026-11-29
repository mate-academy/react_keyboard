import React from 'react';

type State = {
  key: string | null;
};

export class App extends React.Component<{}, State> {
  state: Readonly<State> = {
    key: null,
  };

  handleKey = (e: KeyboardEvent) => {
    this.setState({ key: e.key });
  };

  componentDidMount(): void {
    document.addEventListener('keyup', this.handleKey);
  }

  componentWillUnmount(): void {
    document.removeEventListener('keyup', this.handleKey);
  }

  render() {
    const { key } = this.state;

    return (
      <div className="App">
        {key ? (
          <p className="App__message">The last pressed key is [{key}]</p>
        ) : (
          <p className="App__message">Nothing was pressed yet</p>
        )}
      </div>
    );
  }
}
