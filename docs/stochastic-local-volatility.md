# 확률적 국소 변동성 모형

# 개요

**확률적 국소 변동성 모형(stochastic local volatility model)** 은 따로 움직이는 분산에 시각과 주가의 함수 $L(t,S)$ 를 곱해 주가의 변동성으로 쓰는 옵션 가격 모형이다. [국소 변동성 모형](local-volatility.md)은 오늘의 유럽형 콜 가격을 전부 맞추지만, 주가가 오르면 [내재 변동성](implied-volatility.md) 곡선이 시장과 반대로 움직인다. [Heston 모형](heston-model.md)은 곡선의 움직임이 시장에 가깝지만 모수 다섯 개로 모든 행사가와 만기의 콜 가격을 맞추지는 못한다.

이 모형은 $L$ 을 시장 콜 가격이 정확히 다시 나오도록 정하고, 주가와 함께 움직이는 곡선은 분산의 확산에 맡긴다.

# 직관

Heston 모형에서 $\kappa=2$, $\theta=v_0=0.04$, $\xi=0.5$, $\rho=-0.7$ 로 두면 1 년 만기의 국소 변동성은 행사가 $90$, $100$, $110$ 에서 $0.216$, $0.177$, $0.146$ 이다. 시장의 콜 가격에서 Dupire 공식으로 읽은 국소 변동성이 같은 자리에서 $0.230$, $0.190$, $0.160$ 이라 하자. Heston 모형의 콜 가격은 세 행사가에서 모두 시장보다 싸다.

국소 변동성은 주가가 $K$ 에 있을 때 분산의 평균의 제곱근이다. 그래서 주가가 $K$ 근처에 있는 경로의 분산에 $L(1,K)^2$ 을 곱하면 그 자리의 국소 변동성이 $L(1,K)$ 배가 된다. 시장에 맞추려면 $L$ 은 시장 값을 Heston 모형의 값으로 나눈 비여야 한다.

$$
\begin{aligned}
L(1,90)&=0.230/0.216\approx 1.065\cr
L(1,100)&=0.190/0.177\approx 1.073\cr
L(1,110)&=0.160/0.146\approx 1.096
\end{aligned}
$$

그런데 $L$ 을 곱하면 주가의 경로가 바뀌고, 주가가 $K$ 에 있을 때 분산의 평균도 바뀐다. 그래서 위의 비는 첫 어림이고, $L$ 을 정하는 식에 $L$ 자신이 만든 분포가 들어간다. 이 순환은 시각을 앞으로 한 칸씩 나아가며 풀린다. 시각 $t$ 까지의 $L$ 이 정해져 있으면 시각 $t$ 의 분포가 정해지고, 그 분포로 시각 $t$ 의 $L$ 을 정한다.

# 정의

## 확률적 국소 변동성 모형

위험중립 측도 아래에서 주가 $S_t$ 와 분산 $v_t$ 가 다음을 따르는 모형을 확률적 국소 변동성 모형이라 한다.

$$
\begin{aligned}
dS_t&=rS_t\thinspace dt+L(t,S_t)\sqrt{v_t}\thinspace S_t\thinspace dW_t^1\cr
dv_t&=\kappa(\theta-v_t)\thinspace dt+\xi\sqrt{v_t}\thinspace dW_t^2
\end{aligned}
$$

$W^1$ 과 $W^2$ 는 상관이 $\rho$ 인 [Brown 운동](brownian-motion.md)이다. 분산의 식은 Heston 모형의 것이고, 다른 확률적 변동성 모형의 분산을 써도 된다. 함수 $L$ 을 **지렛대 함수(leverage function)** 라 한다. 직관 절의 첫 어림은 $L(1,90)\approx 1.065$ 다.

## 보정 조건

시장 콜 가격에서 Dupire 공식으로 읽은 국소 변동성을 $\sigma_{\mathrm{loc}}(t,K)$ 라 한다. 지렛대 함수가 다음을 만족하면 모형이 시장에 **보정(calibrated)** 되었다고 한다.

$$
L(t,K)^2\thinspace E\lbrack v_t\mid S_t=K\rbrack=\sigma_{\mathrm{loc}}(t,K)^2
$$

조건부 기댓값은 $L$ 을 넣은 모형 자신의 분포로 계산한다. 직관 절의 비 $0.230/0.216$ 은 이 기댓값을 $L=1$ 인 Heston 모형의 값으로 바꾼 것이다. Heston 모형의 국소 변동성 $0.216$ 이 그 모형의 조건부 기댓값의 제곱근이기 때문이다.

# 성질

## 콜 가격의 재현

보정 조건을 만족하면 모든 $t$ 에서 $S_t$ 의 분포가 국소 변동성 모형의 분포와 같고, 모든 만기와 행사가의 유럽형 콜 가격이 시장과 같다.[^1]

증명의 요지. 이 모형의 주가는 확산 계수가 $L(t,S_t)^2v_t$ 인 과정이다. Gyöngy 정리(Gyöngy's theorem)에 따르면, 확산 계수를 주가가 $K$ 일 때의 조건부 기댓값으로 바꾼 국소 변동성 모형은 원래 과정과 시각마다 주변분포가 같다. $L(t,S_t)$ 는 $S_t=K$ 이면 상수 $L(t,K)$ 이므로 기댓값 밖으로 나온다.

$$
E\lbrack L(t,S_t)^2v_t\mid S_t=K\rbrack=L(t,K)^2E\lbrack v_t\mid S_t=K\rbrack
$$

보정 조건에서 이것이 $\sigma_{\mathrm{loc}}(t,K)^2$ 이므로 시장 국소 변동성 모형과 주변분포가 같다. 콜 가격은 만기 주가의 분포로만 정해지므로 시장 가격과 같다.

## 비선형 확률미분방정식

$L$ 이 $(S_t,v_t)$ 의 결합분포에 의존하므로 보정된 모형은 계수가 해 자신의 분포에 의존하는 McKean–Vlasov 꼴의 [확률미분방정식](stochastic-differential-equations.md)(McKean–Vlasov equation)이다. 결합밀도 $p(t,s,v)$ 는 2 차원 [Fokker–Planck 방정식](fokker-planck.md)을 따른다. 조건부 기댓값은 $v$ 에 대한 두 적분의 비이므로, 보정 조건의 양변에 분모를 곱하면 다음과 같이 쓰인다.

$$
L(t,K)^2\int v\thinspace p(t,K,v)\thinspace dv=\sigma_{\mathrm{loc}}(t,K)^2\int p(t,K,v)\thinspace dv
$$

이 방정식과 Fokker–Planck 방정식을 시각 순서로 함께 풀면 $L$ 이 정해진다.[^1]

## 혼합 비율

분산의 변동성 $\xi$ 를 $\eta\xi$ 로 바꾸고 $\eta\in\lbrack 0,1\rbrack$ 마다 다시 보정한다. $\eta=0$ 이면 분산의 식에 잡음이 없어 분산이 정해진 함수 $v(t)$ 가 된다. 그러면 보정 조건은 $L(t,K)^2v(t)=\sigma_{\mathrm{loc}}(t,K)^2$ 이고, 모형은 국소 변동성 모형이다. $\eta$ 를 바꾸어도 유럽형 콜 가격은 그대로이고 [장벽 옵션](barrier-options.md)처럼 경로에 의존하는 상품의 가격만 바뀐다. $\eta$ 는 그런 상품의 시장 가격에 맞춘다.

# 활용

- 입자 방법에 의한 보정. 경로 $N$ 개를 시각 순서로 함께 모의하고, 각 시각에 조건부 기댓값을 [Nadaraya–Watson 추정량](nadaraya-watson-estimator.md)으로 어림해 $L$ 을 정한다. 주가가 $K$ 에 가까운 경로일수록 큰 무게를 주는 핵 $\delta_h$ 로 경로들의 분산을 가중 평균한다.[^2]

$$
E\lbrack v_t\mid S_t=K\rbrack\approx\frac{\sum_{i=1}^Nv_t^i\thinspace\delta_h(S_t^i-K)}{\sum_{i=1}^N\delta_h(S_t^i-K)}
$$

```javascript
// 입자 방법. sigmaLoc 은 시장 국소 변동성, kernelMean 은 위 식의 어림
function calibrateLeverage(paths, times, grid, sigmaLoc, kernelMean, step) {
  const L = [];
  for (let k = 0; k < times.length; k++) {
    const t = times[k];
    L[k] = grid.map((K) => sigmaLoc(t, K) / Math.sqrt(kernelMean(paths, K)));
    paths = paths.map((p) => step(p, t, (S) => interpolate(grid, L[k], S)));
  }
  return L;
}
```

- 이색 옵션의 가격. 외환과 주식 시장에서 장벽 옵션, 선도 시작 옵션의 가격을 유럽형 콜 가격에 맞춘 채 계산한다.
- 헤지 비율. 주가가 움직일 때 내재 변동성 곡선이 분산의 확산을 따라 움직이므로, 국소 변동성 모형보다 시장에 가까운 델타를 낸다. [SABR 모형](sabr-model.md)(stochastic alpha beta rho)에 지렛대 함수를 곱한 판본도 같은 목적으로 쓴다.

[^1]: Yong Ren, Dilip Madan, and Michael Qian Qian, "Calibrating and pricing with embedded local volatility models", *Risk*, September 2007.
[^2]: Julien Guyon and Pierre Henry-Labordère, "Being particular about calibration", *Risk*, January 2012.

# 연관 문서

## 선수지식

- [Heston 모형](heston-model.md)
- [국소 변동성 모형](local-volatility.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
