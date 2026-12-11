import React from 'react';

type Props = {};

// export const App: React.FC = () => (
//   <div className="App">
//     <p className="App__message">The last pressed key is [Enter]</p>
//   </div>
// );

export class App extends React.Component<Props> {
  state = {
    pressedKey: '',
  };

  handleKeyboard = (event: KeyboardEvent) => {
    this.setState(() => ({
      pressedKey: event.key,
    }));
  };

  componentDidMount() {
    document.addEventListener('keyup', this.handleKeyboard);
  }

  componentWillUnmount() {
    document.removeEventListener('keyup', this.handleKeyboard);
  }

  render() {
    return (
      <div className="App">
        {this.state.pressedKey === '' ? (
          <p className="App__message">Nothing was pressed yet</p>
        ) : (
          <p className="App__message">{`The last pressed key is [${this.state.pressedKey}]`}</p>
        )}
      </div>
    );
  }
}
