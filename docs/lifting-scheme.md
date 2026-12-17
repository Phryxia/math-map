# 리프팅 구성

# 개요

**리프팅 구성(lifting scheme)** 은 신호를 짝수 번째 값과 홀수 번째 값으로 나눈 뒤, 한쪽으로 다른 쪽을 예측하고 그 어긋남으로 다시 고치는 일을 되풀이해 웨이블릿 변환을 계산하는 방법이다. 측정값 $2,3,4,7,6,4,2,2$ 에서 홀수 번째 값을 양옆 짝수 번째 값의 평균으로 예측하면, 어긋남은 튄 값 $7$ 이 있는 위치에서만 $0$ 이 아니다. 리프팅 구성은 짝수 번째 값과 이 어긋남을 저장하고, 같은 계산을 거꾸로 해 측정값을 그대로 되살린다.

# 직관

[웨이블릿 변환](wavelet-transform.md)의 Haar 단계는 이웃한 두 값을 평균과 차이로 바꾼다. 측정값 $x=(2,3,4,7,6,4,2,2)$ 를 짝수 번째 $e=(2,4,6,2)$ 와 홀수 번째 $o=(3,7,4,2)$ 로 나누면 이 계산이 두 걸음으로 쪼개진다. 먼저 홀수 번째 값을 바로 왼쪽 값으로 예측하고 어긋남 $d=o-e=(1,3,-2,0)$ 을 적는다. 다음에 짝수 번째 값에 $d/2$ 를 더하면 $s=e+d/2=(2.5,5.5,5,2)$ 이고, 이것이 각 쌍의 평균이다.

두 걸음은 거꾸로 풀린다. $e=s-d/2$ 로 짝수 번째 값이 돌아오고, $o=d+e$ 로 홀수 번째 값이 돌아온다. 예측을 어떻게 바꿔도 이 풀이는 그대로 된다.

$d$ 는 측정값이 고르게 오르는 앞부분 $2,3,4$ 에서도 $1$ 이다. 왼쪽 값 하나로 예측하면 오르는 기울기가 어긋남에 그대로 남는다. 홀수 번째 값을 양옆 짝수 번째 값의 평균으로 예측하는 다음 식을 쓰면 직선 위의 값은 정확히 맞는다.

$$
d_k=o_k-\frac12(e_k+e_{k+1})
$$

오른쪽 끝의 $e_4$ 는 없으므로 $e_3$ 을 쓴다. 그러면 $d=(0,2,0,0)$ 이고, $0$ 이 아닌 것은 튄 값 $7$ 이 있는 $k=1$ 뿐이다.

아래 그림의 왼쪽은 입력 $x$ 이고, 가운데와 오른쪽은 두 예측의 어긋남 $d$ 다. 왼쪽 값으로 예측하면 막대 셋이 $0$ 이 아니고, 양옆 평균으로 예측하면 튄 위치 하나만 남는다.

![왼쪽은 높이 2, 3, 4, 7, 6, 4, 2, 2 인 막대 여덟 개, 가운데는 높이 1, 3, −2, 0 인 막대 넷, 오른쪽은 높이 0, 2, 0, 0 인 막대 넷](figures/lifting-scheme-predict.svg)

양옆 평균으로 예측하고 나면 $e$ 를 쌍의 평균으로 쓸 수 없다. $x$ 의 평균은 $30/8=3.75$ 인데 $e$ 의 평균은 $14/4=3.5$ 다. 그래서 짝수 번째 값에 이웃한 두 어긋남의 $1/4$ 을 더하는 다음 식을 쓴다.

$$
s_k=e_k+\frac14(d_{k-1}+d_k)
$$

왼쪽 끝의 $d_{-1}$ 은 $d_0$ 으로 둔다. 그러면 $s=(2,4.5,6.5,2)$ 이고 평균이 $3.75$ 다. 거꾸로 풀 때는 $s$ 와 $d$ 에서 $e$ 를 먼저 구하고, $e$ 와 $d$ 에서 $o$ 를 구한다.

# 정의

## 분할, 예측, 갱신

수열 $x$ 를 $e_k=x_{2k}$ 와 $o_k=x_{2k+1}$ 로 나누는 것을 **분할(split)** 이라 한다. 짝수 번째 값의 선형 결합 $P(e)$ 로 다음 값을 계산하는 것을 **예측 단계(predict step)** 라 한다.

$$
d=o-P(e)
$$

세부의 선형 결합 $U(d)$ 로 다음 값을 계산하는 것을 **갱신 단계(update step)** 라 한다.

$$
s=e+U(d)
$$

$s$ 를 **거친 값(coarse coefficients)**, $d$ 를 **세부(detail coefficients)** 라 한다. 분할 뒤에 예측과 갱신을 번갈아 몇 번 하는 계산이 리프팅 구성이다. 직관 절의 첫 예는 $P(e)$ 의 $k$ 번째 값이 $e_k$, $U(d)$ 의 $k$ 번째 값이 $d_k/2$ 이고 Haar 단계다. 둘째 예는 두 값이 각각 $(e_k+e_{k+1})/2$ 와 $(d_{k-1}+d_k)/4$ 다.

둘째 예를 $x$ 의 값으로 풀어 쓰면 $s_k$ 는 $x_{2k-2},\dots,x_{2k+2}$ 에 무게 $-1/8,1/4,3/4,1/4,-1/8$ 을 준 합이고, $d_k$ 는 $x_{2k},x_{2k+1},x_{2k+2}$ 에 무게 $-1/2,1,-1/2$ 를 준 합이다. 두 필터의 길이를 따서 이것을 5/3 웨이블릿(5/3 wavelet)이라 한다.

## 다위상 행렬 꼴

수열 $e$ 를 $e_k$ 를 계수로 갖는 [z 변환](z-transform.md) $E(z)$ 로 적으면 $e_{k+1}$ 은 $zE(z)$ 에, $d_{k-1}$ 은 $z^{-1}D(z)$ 에 대응한다. 예측과 갱신의 무게를 [Laurent 다항식](laurent-polynomials.md) $P(z)$, $U(z)$ 로 적으면 한 번의 예측과 갱신은 다음 행렬 곱이다.

$$
\begin{pmatrix}S(z)\cr D(z)\end{pmatrix}=\begin{pmatrix}1&U(z)\cr 0&1\end{pmatrix}\begin{pmatrix}1&0\cr -P(z)&1\end{pmatrix}\begin{pmatrix}E(z)\cr O(z)\end{pmatrix}
$$

5/3 웨이블릿은 $P(z)=(1+z)/2$, $U(z)=(1+z^{-1})/4$ 이다. 두 채널 필터 뱅크의 저역 필터와 고역 필터를 각각 짝수 계수와 홀수 계수로 나눈 $2\times 2$ Laurent 다항식 행렬을 **다위상 행렬(polyphase matrix)** 이라 하고, 리프팅 구성의 다위상 행렬은 위와 같은 삼각 행렬의 곱이다.

## 계산 절차

5/3 웨이블릿의 정수판은 예측과 갱신의 결과를 내림한다[^3]. 내림을 해도 역변환이 같은 값을 빼므로 정수가 정수로 정확히 돌아온다.

```javascript
// 길이가 짝수인 정수 배열 x 에 정수 5/3 리프팅 한 단계를 한다. 끝은 대칭으로 잇는다
function lift53(x) {
  const n = x.length / 2;
  const e = [], o = [];
  for (let k = 0; k < n; k++) { e.push(x[2 * k]); o.push(x[2 * k + 1]); }
  const d = o.map((v, k) => v - Math.floor((e[k] + e[Math.min(k + 1, n - 1)]) / 2));
  const s = e.map((v, k) => v + Math.floor((d[Math.max(k - 1, 0)] + d[k] + 2) / 4));
  return { s, d };
}

// 위 함수의 역이다. 갱신을 먼저 빼고 예측을 더한다
function unlift53({ s, d }) {
  const n = s.length;
  const e = s.map((v, k) => v - Math.floor((d[Math.max(k - 1, 0)] + d[k] + 2) / 4));
  const o = d.map((v, k) => v + Math.floor((e[k] + e[Math.min(k + 1, n - 1)]) / 2));
  const x = [];
  for (let k = 0; k < n; k++) x.push(e[k], o[k]);
  return x;
}
```

직관 절의 $x$ 에서는 $d=(0,2,0,0)$, $s=(2,5,7,2)$ 가 나온다.

# 성질

## 완전 재구성

$P$ 와 $U$ 가 무엇이든 리프팅 구성은 역변환을 갖는다. 갱신은 $e=s-U(d)$ 로, 예측은 $o=d+P(e)$ 로 되돌아가고, 단계를 역순으로 풀면 $x$ 가 나온다. $P$ 와 $U$ 가 선형이 아니어도 되므로 내림을 넣은 정수판도 역변환을 갖는다. 다위상 행렬 꼴에서는 삼각 행렬의 행렬식이 $1$ 이고 역행렬이 $P$ 와 $U$ 의 부호만 바꾼 것이다.

## 다항식과 세부

$P(e)$ 의 $k$ 번째 값이 $(e_k+e_{k+1})/2$ 인 직선 예측은 $x_n$ 이 $n$ 의 1차 이하 다항식이면 $d=0$ 을 준다. 이웃 네 짝수 번째 값으로 예측하는 다음 식을 쓰면 3차 이하 다항식에서 $d=0$ 이다.

$$
d_k=o_k-\frac1{16}\left(-e_{k-1}+9e_k+9e_{k+1}-e_{k+2}\right)
$$

괄호 안의 무게는 네 점을 지나는 3차 다항식을 가운데에서 잰 값이므로 3차 이하 다항식에서 정확하다. 이것이 [4점 세분](four-point-subdivision.md)의 새 점 규칙이다. 매끄러운 구간의 세부는 작고, 큰 세부는 다항식에서 벗어난 위치에만 남는다.

## 평균의 보존

$P$ 의 무게의 합이 $1$ 이고 $U$ 의 무게의 합이 $1/2$ 이면, 유한 개만 $0$ 이 아닌 수열 $x$ 에 대해 다음 등식이 성립한다.

$$
\sum s_k=\frac12\sum x_n
$$

두 합은 각각 모든 $k$ 와 모든 $n$ 에 걸친다. $d_k$ 들의 합은 $o_k$ 들의 합에서 $e_k$ 들의 합을 뺀 것이므로 다음 등식이 나온다.

$$
\sum s_k=\sum e_k+\frac12\sum d_k=\frac12\left(\sum e_k+\sum o_k\right)
$$

모든 합은 모든 $k$ 에 걸친다. 그래서 거친 값의 평균이 입력의 평균과 같다. Haar 단계와 5/3 웨이블릿이 이 조건을 만족한다.

## 인수분해 정리

다위상 행렬의 행렬식이 $1$ 인 FIR(finite impulse response) 두 채널 필터 뱅크는 모두 리프팅 단계와 대각 배율의 곱으로 쓸 수 있다[^1]. 곧 Laurent 다항식 $p_i(z)$, $u_i(z)$ 와 상수 $K\ne 0$ 이 있어 다위상 행렬이 다음 곱이다.

$$
\begin{pmatrix}K&0\cr 0&1/K\end{pmatrix}\prod\begin{pmatrix}1&u_i(z)\cr 0&1\end{pmatrix}\begin{pmatrix}1&0\cr -p_i(z)&1\end{pmatrix}
$$

곱은 $i=1$ 부터 $m$ 까지 걸친다. 증명은 저역 필터의 짝수 계수 쪽과 홀수 계수 쪽 Laurent 다항식에 [유클리드 알고리즘](euclidean-algorithm.md)의 나눗셈을 되풀이하는 데서 시작한다. 그러면 나눗셈 한 번이 몫을 무게로 하는 리프팅 단계 하나이고, 나머지의 차수가 줄어 유한 번에 끝난다. 길이가 긴 필터에서는 리프팅 단계로 계산하면 필터를 그대로 적용할 때보다 곱셈과 덧셈이 점근적으로 절반이 된다[^1].

# 활용

- 영상 압축. JPEG 2000(Joint Photographic Experts Group 2000) 표준의 무손실 모드는 정수 5/3 웨이블릿을, 손실 모드는 Cohen–Daubechies–Feauveau 9/7 웨이블릿을 리프팅 단계로 계산한다.
- 제자리 계산. 갱신은 $e$ 가 있던 위치에, 예측은 $o$ 가 있던 위치에 결과를 덮어쓰므로 입력 배열 말고 메모리가 따로 들지 않는다.
- 2세대 웨이블릿(second generation wavelets). 표본 간격이 고르지 않은 자료, 구간의 끝, 구면 위의 자료에서 예측을 그 위치의 다항식 보간으로 바꾸면 평행이동과 확대로 만들 수 없는 웨이블릿이 나온다[^2].
- 보간 웨이블릿. 4점 예측만 하고 역변환에서 세부를 모두 $0$ 으로 두면 $o$ 가 4점 세분의 새 점이 되어, 역변환 한 번이 4점 세분 한 단계다.

[^1]: I. Daubechies, W. Sweldens, "Factoring wavelet transforms into lifting steps", Journal of Fourier Analysis and Applications 4 (1998), 247–269.

[^2]: W. Sweldens, "The lifting scheme: A construction of second generation wavelets", SIAM Journal on Mathematical Analysis 29 (1998), 511–546.

[^3]: A. R. Calderbank, I. Daubechies, W. Sweldens, B.-L. Yeo, "Wavelet transforms that map integers to integers", Applied and Computational Harmonic Analysis 5 (1998), 332–369.

# 연관 문서

## 선수지식

- [웨이블릿 변환](wavelet-transform.md)
- [4점 세분](four-point-subdivision.md)

## 더 알아보기

- [쌍직교 웨이블릿](biorthogonal-wavelets.md)

#signal_processing #analysis #algorithms
