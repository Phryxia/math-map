# 격자 규칙

# 개요

**격자 규칙(lattice rule)** 은 정사각형이나 정육면체 위의 적분을, 한 방향으로 일정한 간격씩 나아가며 경계에서 반대편으로 넘어가는 점들의 평균으로 어림하는 방법이다. 변수가 $10$ 개인 함수를 정육면체 $\lbrack 0,1)^{10}$ 에서 적분할 때 좌표마다 $5$ 줄씩 모눈을 놓으면 점이 $5^{10}=9765625$ 개다. 점의 수를 차원에 따라 거듭제곱으로 늘리지 않고 고르게 퍼진 점을 골라야 한다.

격자 규칙은 함수를 [Fourier 급수](fourier-series.md)로 풀었을 때 어느 진동수의 항이 틀리게 더해지는지를 점의 방향 하나로 정한다. 그래서 오차를 만드는 진동수가 높아지도록 방향을 고른다.

# 직관

정사각형 $\lbrack 0,1)^2$ 에서 점 $(0,0)$ 을 출발해 $(1/5,2/5)$ 씩 나아가고, 좌표가 $1$ 을 넘으면 $1$ 을 뺀다. 다섯 점은 다음과 같다.

$$
(0,0),\ (0.2,0.4),\ (0.4,0.8),\ (0.6,0.2),\ (0.8,0.6).
$$

![단위 정사각형 안의 다섯 점 (0,0), (0.2,0.4), (0.4,0.8), (0.6,0.2), (0.8,0.6). 폭 0.2 인 세로 칸 다섯과 가로 칸 다섯마다 점이 하나씩 놓여 있다](figures/lattice-rules-five-points.svg)

그림에서 가로 다섯 칸과 세로 다섯 칸에 점이 하나씩 든다. 함수 $f(x,y)=(1+\cos 2\pi x)(1+\cos 2\pi y)$ 의 적분은 $1$ 이고, 다섯 점에서의 평균도 $1$ 이다. 함수를 펼치면 $1$, $\cos 2\pi x$, $\cos 2\pi y$, $\cos 2\pi x\cos 2\pi y$ 의 합이고, 상수가 아닌 항은 다섯 점에서 평균을 내면 $0$ 이 되기 때문이다.

함수 $g(x,y)=\cos 2\pi(x+2y)$ 는 적분이 $0$ 이다. 그러나 $k$ 번째 점에서 $x+2y$ 는 $k/5+4k/5=k$ 와 정수만큼 다르므로 $g$ 는 다섯 점 모두에서 $1$ 이고, 평균은 $1$ 이다. 진동수 $(1,2)$ 의 진동이 점들 위에서 상수로 보인 것이 오차의 원인이다.

# 정의

## 1 계 격자 규칙

점의 수 $N$ 과 정수 벡터 $z\in\mathbb Z^s$ 로 다음 어림을 **1 계 격자 규칙(rank-1 lattice rule)** 이라 하고, $z$ 를 **생성 벡터(generating vector)** 라 한다. $\lbrace\cdot\rbrace$ 는 좌표마다 소수 부분을 취한 것이다.

$$
Q(f)=\frac1N\sum_{k=0}^{N-1}f\Bigl(\Bigl\lbrace\frac{kz}{N}\Bigr\rbrace\Bigr).
$$

직관 절의 규칙은 $N=5$, $z=(1,2)$ 다. 점들은 $z/N$ 과 $\mathbb Z^s$ 가 생성하는 [격자](lattices.md)를 $\lbrack 0,1)^s$ 로 자른 것이다.

## 쌍대 격자

$h\cdot z\equiv 0\pmod N$ 인 정수 벡터 $h$ 전체를 규칙의 **쌍대 격자(dual lattice)** $L^\perp$ 라 한다. 직관 절에서 $(1,2)$, $(5,0)$, $(-2,1)$, $(1,-3)$ 이 $L^\perp$ 에 들고, $(1,0)$, $(0,1)$, $(1,1)$, $(1,-1)$ 은 들지 않는다.

# 성질

## 오차 공식

정리. $f$ 의 Fourier 계수 $\hat f(h)$ 의 절댓값의 합이 유한하면 다음이 성립한다.

$$
Q(f)-\int_{\lbrack 0,1)^s}f=\sum_{h\in L^\perp,\ h\ne 0}\hat f(h).
$$

증명의 요지. $f$ 를 Fourier 급수 $\sum_h\hat f(h)e^{2\pi ih\cdot x}$ 로 펼쳐 항마다 평균을 낸다. 지수함수 $e^{2\pi ih\cdot x}$ 의 $N$ 점 평균은 등비수열의 합 $\frac1N\sum_ke^{2\pi ikh\cdot z/N}$ 이고, $h\cdot z\equiv 0$ 이면 $1$, 아니면 $0$ 이다. 적분은 $\hat f(0)$ 이므로 남는 것은 $L^\perp$ 의 $0$ 아닌 진동수의 계수다.

직관 절의 $f$ 는 진동수가 $(\pm1,0)$, $(0,\pm1)$, $(\pm1,\pm1)$ 이고 모두 $L^\perp$ 밖이어서 오차가 $0$ 이다. $g$ 의 진동수 $(1,2)$ 와 $(-1,-2)$ 는 $L^\perp$ 에 들고 계수가 $1/2$ 씩이어서 오차가 $1$ 이다.

## 매끄러운 함수의 오차 한계

$r(h)=\prod_j\max(1,\lvert h_j\rvert)$ 라 하자. $\lvert\hat f(h)\rvert\le C\thinspace r(h)^{-\alpha}$ $(\alpha\gt 1)$ 이면 오차 공식에서 다음이 나온다.

$$
\Bigl\lvert Q(f)-\int f\Bigr\rvert\le C\thinspace P_\alpha(z,N),\qquad P_\alpha(z,N)=\sum_{h\in L^\perp,\ h\ne 0}r(h)^{-\alpha}.
$$

$f$ 가 좌표마다 $\alpha$ 번 미분 가능한 주기함수이면 Fourier 계수가 이 꼴로 줄어든다. 그래서 $r(h)$ 가 작은 진동수가 $L^\perp$ 에 들지 않게 $z$ 를 고르는 것이 목표다.

정리(Korobov). 소수 $N$ 마다 $P_\alpha(z,N)=O\bigl(N^{-\alpha}(\log N)^{\alpha s}\bigr)$ 인 생성 벡터 $z$ 가 존재한다.[^1]

증명의 요지. $z$ 를 $\lbrace 1,\dots,N-1\rbrace^s$ 에서 고르게 뽑으면, $0$ 아닌 $h$ 가 $L^\perp$ 에 들 확률은 $1/N$ 이하다. $P_\alpha$ 의 평균을 이 확률로 어림하면 평균 이하인 $z$ 가 있다.

## 성분별 구성

생성 벡터를 $z_1=1$ 부터 한 성분씩 정한다. $z_1,\dots,z_{j-1}$ 을 고정하고, $z_j$ 를 $\lbrace 1,\dots,N-1\rbrace$ 에서 $P_\alpha$ 를 가장 작게 하는 값으로 정한다. 이 **성분별 구성(component-by-component construction)** 으로 얻은 $z$ 도 Korobov 정리와 같은 차수의 한계를 만족한다.[^2][^3]

```javascript
// N: 소수인 점의 수, s: 차원, Palpha(z, N): 앞 성분들로 계산한 오차 한계
function componentByComponent(N, s, Palpha) {
  const z = [1];
  for (let j = 1; j < s; j++) {
    let best = 1;
    let bestValue = Infinity;
    for (let c = 1; c < N; c++) {
      const value = Palpha([...z, c], N);
      if (value < bestValue) {
        bestValue = value;
        best = c;
      }
    }
    z.push(best);
  }
  return z;
}
```

# 활용

- 무작위 이동과 오차 어림. 균등 난수 벡터 $\Delta$ 를 뽑아 모든 점을 $\lbrace kz/N+\Delta\rbrace$ 로 옮기면 평균이 적분의 불편추정량이 된다. 이동을 서로 독립으로 여러 번 해서 어림값들의 표본 분산으로 오차를 잰다(Cranley–Patterson).[^4]
- 주기가 아닌 함수. 함수를 주기함수로 바꾸는 변수 변환을 한 뒤 격자 규칙을 쓴다. 금융과 불확실성 정량화의 고차원 기댓값 계산에서 [Sobol 수열](sobol-sequences.md)의 점 대신 쓴다. 두 방법의 오차는 모두 [Koksma–Hlawka 부등식](koksma-hlawka-inequality.md)의 불일치도로도 묶인다.
- 2 차원의 Fibonacci 격자. $N$ 이 [Fibonacci 수](fibonacci-numbers.md) $F_m$ 이고 $z=(1,F_{m-1})$ 이면, $P_\alpha(z,N)=O(N^{-\alpha}\log N)$ 이다.[^1]

[^1]: I. H. Sloan, S. Joe, *Lattice Methods for Multiple Integration*, Oxford University Press (1994).
[^2]: I. H. Sloan, A. V. Reztsov, "Component-by-component construction of good lattice rules", *Mathematics of Computation* **71** (2002), 263–273.
[^3]: F. Y. Kuo, "Component-by-component constructions achieve the optimal rate of convergence for multivariate integration in weighted Korobov and Sobolev spaces", *Journal of Complexity* **19** (2003), 301–320.
[^4]: R. Cranley, T. N. L. Patterson, "Randomization of number theoretic methods for multiple integration", *SIAM Journal on Numerical Analysis* **13** (1976), 904–914.

# 연관 문서

## 선수지식

- [Koksma–Hlawka 부등식](koksma-hlawka-inequality.md)
- [Fourier 급수](fourier-series.md)

## 더 알아보기

아직 연결한 문서가 없다.

#number_theory #analysis #algorithms #probability
