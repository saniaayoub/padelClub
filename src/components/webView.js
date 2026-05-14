import React, { Component } from 'react';
import { WebView } from 'react-native-webview';
import { moderateScale } from 'react-native-size-matters';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
class WebViewThatOpensLinksInNavigator extends Component {
  constructor(props) {
    super(props);
    this.webView = React.createRef();
    this.state = {
      loading: true,
    };
  }

  render() {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          overflow: 'hidden',
          backgroundColor: '#fff',
        }}
      >
        <WebView
          ref={ref => {
            this.webview = ref;
          }}
          source={{
            uri: this.props.url,
          }}
          style={{
            marginTop: moderateScale(20),
          }}
          onLoadStart={() => this.setState({ loading: true })}
          onLoadEnd={() => this.setState({ loading: false })}
          onNavigationStateChange={event => {
            if (
              (event.title && event.title.includes('transactionId')) ||
              (event.url && event.url.includes('transactionId'))
            ) {
              this.setState({ loading: false });
              this.props.onSuccess();
            }
          }}
        />
        {this.state.loading && (
          <View style={styles.loadingOverlay} pointerEvents="none">
            <ActivityIndicator size="large" color="#000" />
          </View>
        )}
      </SafeAreaView>
    );
  }
}

export default WebViewThatOpensLinksInNavigator;

const styles = StyleSheet.create({
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
});
