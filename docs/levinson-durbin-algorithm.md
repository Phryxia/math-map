# Levinson–Durbin 알고리즘

# 개요

**Levinson–Durbin 알고리즘(Levinson–Durbin algorithm)** 은 지난 값 $m$ 개로 다음 값을 맞히는 최선의 가중치를 $m=1,2,3,\dots$ 의 순서로, 앞 단계의 답을 고쳐 가며 구하는 알고리즘이다. 지난 값을 하나 더 쓸 때마다 연립방정식을 처음부터 다시 풀면, 가중치 $p$ 개를 구하는 데 미지수가 $p$ 개인 방정식의 소거가 든다. 이 알고리즘은 방정식의 행렬이 대각선을 따라 같은 성분을 갖는다는 것을 써서, 앞 단계의 가중치에 수 하나만 더 계산해 다음 단계의 가중치를 얻는다.

# 직관

평균이 $0$ 인 측정값의 수열이 $\mathbb E\lbrack x\lbrack n\rbrack^2\rbrack=1$ 이고, 한 칸이나 두 칸 떨어진 두 값의 곱의 평균이 모두 $1/2$ 이다. 지난 값으로 $x\lbrack n\rbrack$ 을 맞혀 제곱오차의 평균을 가장 작게 하려 한다. 이것은 [Wiener 필터](wiener-filter.md)에서 목표를 $d\lbrack n\rbrack=x\lbrack n\rbrack$, 관측을 지난 값으로 둔 경우다.

지난 값 하나를 쓰면 $\hat x\lbrack n\rbrack=a\thinspace x\lbrack n-1\rbrack$ 이고, 오차 $x\lbrack n\rbrack-a\thinspace x\lbrack n-1\rbrack$ 의 제곱 평균 $1-a+a^2$ 은 $a=1/2$ 에서 가장 작은 값 $3/4$ 를 갖는다.

지난 값 둘을 쓰면 $\hat x\lbrack n\rbrack=a_1x\lbrack n-1\rbrack+a_2x\lbrack n-2\rbrack$ 이고, 두 가중치로 미분해 $0$ 으로 놓으면 $a_1+a_2/2=1/2$, $a_1/2+a_2=1/2$ 이 나온다. 해는 $a_1=a_2=1/3$ 이고 오차의 제곱 평균은 $2/3$ 이다.

둘째 연립방정식은 첫째 답 $1/2$ 을 쓰지 않고 풀었다. 첫째 답을 고쳐 쓰면, 새 가중치는 $a_2=k$ 와 $a_1=1/2-k/2$ 꼴이다. 첫째 방정식에 넣으면 $1/2-k/2+k/2=1/2$ 로 저절로 성립하고, 둘째 방정식 $1/4-k/4+k=1/2$ 에서 $k=1/3$ 이 나온다. 새로 정할 수는 $k$ 하나뿐이다.

![왼쪽은 k=0 에서 1, k=±1 과 ±2 에서 1/2 인 자기상관 막대 다섯 개, 오른쪽은 지난 값 0, 1, 2 개를 쓸 때의 예측오차 1, 3/4, 2/3 을 그린 막대 셋](figures/levinson-durbin-algorithm-example.svg)

위 그림의 왼쪽은 이 수열의 자기상관이고, 오른쪽은 지난 값을 $0,1,2$ 개 쓸 때 오차의 제곱 평균이다.

# 정의

## 정규방정식

$x$ 를 자기상관이 $r\lbrack k\rbrack=\mathbb E\lbrack x\lbrack n\rbrack x\lbrack n-k\rbrack\rbrack$ 인 광의 정상 과정이라 한다. 차수 $m$ 의 **선형 예측(linear prediction)** 은 지난 값 $x\lbrack n-j\rbrack$ 에 가중치 $a_j$ 를 곱해 $j=1$ 부터 $m$ 까지 더한 값 $\hat x\lbrack n\rbrack$ 이고, 제곱오차의 평균을 가장 작게 하는 가중치는 다음 연립방정식의 해다.

$$
\sum a_j\thinspace r\lbrack i-j\rbrack=r\lbrack i\rbrack
$$

여기서 $i=1,\dots,m$ 이고, 합은 $j=1$ 부터 $m$ 까지 걸친다. 이것을 **Yule–Walker 방정식(Yule–Walker equations)** 이라 한다. 계수 행렬 $R_m$ 의 $(i,j)$ 성분은 $r\lbrack i-j\rbrack$ 이므로 [Toeplitz 행렬](toeplitz-matrices.md)(Toeplitz matrix)이다. 해를 $a_{m,1},\dots,a_{m,m}$ 이라 하고, 그때 오차의 제곱 평균을 $E_m$ 이라 한다. $E_m$ 은 $r\lbrack 0\rbrack$ 에서 $a_{m,j}r\lbrack j\rbrack$ 들의 합을 뺀 값이고, $E_0=r\lbrack 0\rbrack$ 이다.

## 알고리즘

$m=1,2,\dots,p$ 의 순서로 다음 네 식을 계산하는 절차를 **Levinson–Durbin 알고리즘** 이라 한다[^1].

$$
\begin{gathered}
k_m=\frac{r\lbrack m\rbrack-\sum a_{m-1,j}\thinspace r\lbrack m-j\rbrack}{E_{m-1}}\cr
a_{m,m}=k_m\cr
a_{m,j}=a_{m-1,j}-k_m\thinspace a_{m-1,m-j}\cr
E_m=(1-k_m^2)E_{m-1}
\end{gathered}
$$

첫 식의 합은 $j=1$ 부터 $m-1$ 까지 걸치고, 셋째 식은 $1\le j\le m-1$ 에서 쓴다. $k_m$ 을 **반사계수(reflection coefficient)** 라 한다. 반사계수만으로 예측오차를 계산하는 구조가 [격자 필터](lattice-filter.md)다. 직관 절에서 $k_1=1/2$, $E_1=3/4$, $k_2=(1/2-1/4)/(3/4)=1/3$, $E_2=(3/4)(8/9)=2/3$ 이다.

```javascript
// r: 자기상관 r[0..p]. 반환: 가중치 a[1..p], 반사계수 k[1..p], 오차 E
function levinsonDurbin(r, p) {
  let a = [0];                   // a[0] 은 쓰지 않는다
  const k = [0];
  let E = r[0];
  for (let m = 1; m <= p; m++) {
    let acc = r[m];
    for (let j = 1; j < m; j++) acc -= a[j] * r[m - j];
    const km = acc / E;
    const next = [0];
    for (let j = 1; j < m; j++) next[j] = a[j] - km * a[m - j];
    next[m] = km;
    a = next;
    k.push(km);
    E = (1 - km * km) * E;
  }
  return { a, k, E };
}
```

# 성질

## 점화식의 정당성

$J$ 를 성분의 순서를 뒤집는 행렬이라 하면 Toeplitz 행렬은 $JR_{m-1}J=R_{m-1}$ 을 만족한다. 차수 $m-1$ 의 가중치 벡터를 $a_{m-1}$ 이라 하자. 그러면 $a_{m-1}$ 이 우변 $(r\lbrack 1\rbrack,\dots,r\lbrack m-1\rbrack)$ 의 해이므로, 뒤집은 $Ja_{m-1}$ 은 뒤집은 우변 $(r\lbrack m-1\rbrack,\dots,r\lbrack 1\rbrack)$ 의 해다.

새 가중치를 $(a_{m-1}-k\thinspace Ja_{m-1},\thinspace k)$ 꼴로 두면 처음 $m-1$ 개 방정식은 $k$ 에 관계없이 성립하고, 마지막 방정식이 $k=k_m$ 을 정한다. 직관 절의 "저절로 성립" 이 이 계산이다. $E_m$ 의 식은 $E_m$ 의 정의에 새 가중치를 넣어 얻는다.

## 계산량

단계 $m$ 은 곱셈이 약 $2m$ 번이므로 차수 $p$ 까지 $O(p^2)$ 번이다. 일반 연립방정식의 소거는 $O(p^3)$ 번이다. 차수 $1,\dots,p$ 의 예측 가중치와 오차가 모두 함께 나온다.

## 반사계수의 크기

$R_{p+1}$ 이 양의 정부호이면 모든 $m\le p$ 에서 $\lvert k_m\rvert\lt 1$ 이고, 따라서 $E_0\ge E_1\ge\dots\ge E_p\gt 0$ 이다[^1]. 역으로 $\lvert k_m\rvert\lt 1$ 인 수 $p$ 개와 $r\lbrack 0\rbrack\gt 0$ 을 주면 양의 정부호인 자기상관이 하나 정해진다. $E_m=(1-k_m^2)E_{m-1}$ 에서 $k_m=0$ 이면 지난 값을 하나 더 써도 오차가 줄지 않는다.

## 최소 위상

예측오차 필터 $A(z)$ 는 $1$ 에서 $a_{p,j}z^{-j}$ 들을 $j=1$ 부터 $p$ 까지 뺀 것이다. $\lvert k_m\rvert\lt 1$ 이면 $A(z)$ 의 영점이 모두 단위원 안에 있다[^1]. 그래서 $1/A(z)$ 는 [z 변환](z-transform.md) 문서의 기준으로 안정한 인과 [IIR 필터](iir-filters.md)(infinite impulse response)다. 직관 절의 $p=2$ 에서 $A(z)=1-z^{-1}/3-z^{-2}/3$ 의 영점은 $z=(1\pm\sqrt{13})/6$, 곧 약 $0.77$ 과 $-0.43$ 이다.

# 활용

- [Wiener 필터](wiener-filter.md)의 계산. 차수 $M$ 의 Wiener–Hopf 방정식은 계수 행렬이 Toeplitz 이므로, 같은 대칭을 쓰는 Levinson 점화식으로 $O(M^2)$ 번의 연산에 푼다.
- 선형 예측 부호화(linear predictive coding, LPC). 음성의 짧은 구간마다 자기상관을 계산해 예측 가중치를 구하고, 가중치나 반사계수와 예측오차만 보낸다. 반사계수는 $\lvert k_m\rvert\lt 1$ 만 지키면 받는 쪽 필터 $1/A(z)$ 가 안정이므로 양자화하기 좋다.
- 자기회귀 스펙트럼 추정. [스펙트럼 추정](spectral-estimation.md)의 주기도 대신 $E_p/\lvert A(e^{i\omega})\rvert^2$ 을 전력 스펙트럼 밀도의 추정값으로 쓴다.

[^1]: S. Haykin, *Adaptive Filter Theory*, 5th ed., Pearson (2014), 3장.

# 연관 문서

## 선수지식

- [Wiener 필터](wiener-filter.md)

## 더 알아보기

- [격자 필터](lattice-filter.md)
- [자기회귀 모형](autoregressive-models.md)

#signal_processing #linear_algebra #statistics #algorithms
