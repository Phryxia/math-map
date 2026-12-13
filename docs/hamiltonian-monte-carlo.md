# Hamiltonian Monte Carlo

# 개요

**Hamiltonian Monte Carlo(HMC)** 는 확률분포에서 표본을 뽑을 때 점을 역학 법칙에 따라 움직여 멀리 있는 다음 표본을 제안하는 [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md)(Markov chain Monte Carlo, MCMC)다. 밀도가 좁고 긴 영역에 몰려 있으면 [무작위 걷기](random-walks.md) 제안은 보폭을 좁은 폭에 맞춰야 하고, 방향이 매번 바뀌어 긴 쪽으로 거의 나아가지 못한다. HMC 는 $-\log\pi(x)$ 를 위치에너지로 보고 운동량을 하나 뽑아 에너지가 보존되는 운동을 시켜, 한 걸음 안에서 방향을 유지한 채 멀리 간 점을 제안한다.

# 직관

목표분포가 $d$ 차원이고 성분들이 강하게 상관되어 좁고 긴 영역에 밀도가 몰려 있다. 무작위 걷기 제안으로 이 영역을 지나려면 보폭을 영역의 좁은 폭에 맞춰야 하고, 그보다 크게 잡으면 제안점이 영역을 벗어나 밀도가 작아져 거부된다. 보폭 $h$ 의 걸음은 방향이 매번 독립이므로 $t$ 걸음 뒤 출발점에서 떨어진 거리가 $h\sqrt t$ 에 비례한다. 긴 쪽의 길이 $\ell$ 을 지나는 데 걸음 수가 $(\ell/h)^2$ 만큼 든다. 폭이 $0.1$, 길이가 $10$ 이면 $h=0.1$ 로 잡아 약 $10^4$ 걸음이 든다. 같은 보폭으로 한 방향을 유지하며 걸으면 $\ell/h=100$ 걸음이면 된다.

방향이 매번 바뀌어서 느렸으니, 한 걸음 안에서 방향을 유지한다. $-\log\pi(x)$ 를 위치에너지로 보고 운동량 $p$ 를 하나 뽑아 에너지가 보존되는 운동을 시키면, 점이 밀도가 큰 영역을 따라 한 방향으로 흐른다. 운동이 전체 에너지를 보존하므로 출발점과 도착점의 확장된 밀도가 같고, 멀리 간 점도 거부되지 않는다. 운동량은 걸음마다 새로 뽑아 버리며, 그렇게 하면 위치만 떼어 본 분포가 $\pi$ 다.

# 정의

## 확장 분포

HMC 는 목표분포 $\pi(x)$ 에 운동량 $p\in\mathbb R^d$ 를 더해 만든 다음 확장 분포를 불변분포로 갖는 연쇄를 Hamilton 흐름으로 짓는 방법이다.

$$
\begin{aligned}
\pi(x,p)&\propto\exp\big({-}H(x,p)\big)\cr
H(x,p)&=-\log\pi(x)+\tfrac12 p^{\mathsf T}M^{-1}p
\end{aligned}
$$

$\pi(x,p)$ 를 **확장 분포(extended distribution)** 라 하고, $H$ 를 **Hamiltonian** , $M$ 을 양정의 **질량행렬(mass matrix)** 이라 한다. $H$ 의 첫째 항은 위치에너지, 둘째 항은 운동에너지 역할이다. 지수의 합은 곱이 되므로 확장 분포가 두 인수로 갈린다.

$$
\exp\big({-}H(x,p)\big)=\pi(x)\cdot\exp\big({-}\tfrac12 p^{\mathsf T}M^{-1}p\big)
$$

둘째 인수는 평균 $0$, [공분산](covariance.md) $M$ 인 Gauss 분포의 밀도에 비례한다. 그래서 $x$ 와 $p$ 가 독립이고, $x$ 주변분포가 $\pi(x)$ 다. $\pi$ 가 표준정규분포이고 $d=1$, $M=1$ 이면 $H(x,p)=\tfrac12x^2+\tfrac12p^2$ 이다.

## Hamilton 흐름

[Hamilton 역학](hamiltonian-mechanics.md)에서처럼 확장 분포의 Hamilton 방정식은 다음과 같다.

$$
\begin{aligned}
\dot x&=\nabla_p H=M^{-1}p\cr
\dot p&=-\nabla_x H=\nabla\log\pi(x)
\end{aligned}
$$

이 흐름을 따라 $H$ 를 미분하면 두 항이 지워진다.

$$
\begin{aligned}
\frac{d}{dt}H&=\nabla_x H\cdot\dot x+\nabla_p H\cdot\dot p\cr
&=\nabla_x H\cdot\nabla_p H-\nabla_p H\cdot\nabla_x H=0
\end{aligned}
$$

그래서 흐름은 $\pi(x,p)$ 의 등고선 위를 움직인다. 흐름을 시간 $T$ 만큼 따라간 점을 제안으로 쓰면 수락확률이 $1$ 이지만, 흐름을 닫힌 형태로 풀 수 있는 $\pi$ 는 Gauss 분포 정도다. 표준정규분포에서 방정식은 $\dot x=p$, $\dot p=-x$ 이고, 흐름은 원 위의 회전이다.

$$
\begin{aligned}
x(t)&=x_0\cos t+p_0\sin t\cr
p(t)&=-x_0\sin t+p_0\cos t
\end{aligned}
$$

## Leapfrog 적분기

Leapfrog 적분기는 보폭 $\epsilon$ 으로 운동량의 반걸음, 위치의 한 걸음, 운동량의 반걸음을 차례로 밟는다.

$$
\begin{aligned}
p^{+}&=p+\tfrac{\epsilon}{2}\nabla\log\pi(x)\cr
x'&=x+\epsilon M^{-1}p^{+}\cr
p'&=p^{+}+\tfrac{\epsilon}{2}\nabla\log\pi(x')
\end{aligned}
$$

한 걸음은 세 전단사 사상의 합성이다. 각 사상은 한쪽 변수를 다른 쪽 변수만의 함수만큼 옮긴다. 예를 들어 첫 사상의 Jacobi 행렬은 대각 블록이 단위행렬이고 한쪽 비대각 블록만 $0$ 이 아닌 삼각 꼴이라, Jacobi [행렬식](determinants.md)이 $1$ 이다.

표준정규분포에서 $\nabla\log\pi(x)=-x$ 이고, $\epsilon=1$, $x=1$, $p=0$ 에서 한 걸음을 밟는다.

$$
\begin{aligned}
p^{+}&=0+\tfrac12\cdot(-1)=-0.5\cr
x'&=1+1\cdot(-0.5)=0.5\cr
p'&=-0.5+\tfrac12\cdot(-0.5)=-0.75
\end{aligned}
$$

$H=\tfrac12x^2+\tfrac12p^2$ 는 $0.5$ 에서 $0.125+0.28125=0.40625$ 로 바뀌므로 leapfrog 는 $H$ 를 정확히 보존하지 않는다. 정확한 흐름이었다면 시간 $1$ 뒤 $(\cos 1,-\sin 1)\approx(0.54,-0.84)$ 에 있었을 것이다.

## 걸음

한 걸음은 운동량 추출, leapfrog $L$ 회, 수락 판정으로 이루어진다. 시작점을 $(x_0,p_0)$, leapfrog $L$ 회 뒤의 점을 $(x_L,p_L)$ 이라 하자. 제안은 운동량의 부호를 뒤집은 $(x_L,-p_L)$ 이다. 부호를 뒤집는 까닭은 성질 절의 가역성에 있다. $H$ 는 $p$ 의 부호를 바꿔도 같으므로 수락확률은 두 점의 $H$ 차로 적힌다.

$$
\alpha=\min\lbrace 1,\thinspace \exp\big(H(x_0,p_0)-H(x_L,p_L)\big)\rbrace
$$

위의 한 걸음 예에서 $H$ 가 $0.5$ 에서 $0.40625$ 로 줄었으므로 지수가 양수이고 제안을 반드시 받는다.

아래 코드는 반걸음 둘을 이웃한 걸음끼리 합쳐, 처음과 끝만 반걸음이고 중간은 운동량을 온걸음 $\epsilon$ 씩 옮긴다.

```javascript
// logPi(x) = log pi(x) + const, grad(x) = ∇ log pi(x)
function hmcStep(logPi, grad, x, eps, L) {
  let p = gaussian(x.length) // p ~ N(0, I), 질량행렬은 단위행렬
  const h0 = -logPi(x) + dot(p, p) / 2
  let y = x
  p = add(p, scale(grad(y), eps / 2))
  for (let i = 0; i < L; i++) {
    y = add(y, scale(p, eps))
    const half = i === L - 1 ? eps / 2 : eps
    p = add(p, scale(grad(y), half))
  }
  const h1 = -logPi(y) + dot(p, p) / 2
  return Math.log(uniform01()) <= h0 - h1 ? y : x
}
```

# 성질

## Leapfrog 사상의 가역성과 부피 보존

leapfrog 한 걸음을 밟고 운동량의 부호를 뒤집은 뒤 다시 한 걸음을 밟고 부호를 뒤집으면 출발점으로 돌아온다. 정의 절의 예로 확인한다. $(1,0)$ 에서 한 걸음을 밟은 $(0.5,-0.75)$ 의 부호를 뒤집은 $(0.5,0.75)$ 에서 한 걸음을 밟는다.

$$
\begin{aligned}
p^{+}&=0.75+\tfrac12\cdot(-0.5)=0.5\cr
x'&=0.5+0.5=1\cr
p'&=0.5+\tfrac12\cdot(-1)=0
\end{aligned}
$$

$(1,0)$ 으로 돌아왔다. 반걸음, 온걸음, 반걸음의 순서가 앞뒤로 대칭이어서 생기는 성질이다. 그래서 "leapfrog $L$ 회 뒤 부호 뒤집기" 사상을 두 번 쓰면 항등사상이고, 제안이 $(x_0,p_0)$ 에서 $(x_L,-p_L)$ 로 가는 것과 그 반대로 가는 것이 같은 사상으로 일어난다. 부피 보존은 각 사상의 Jacobi 행렬식이 $1$ 인 것에서 나온다.

## 세부균형

HMC 의 걸음은 확장 분포에 대해 세부균형을 만족한다. 부피 보존으로 제안의 Jacobi 행렬식이 $1$ 이고 가역성으로 제안이 대칭이므로, Metropolis–Hastings 수락확률에서 제안밀도의 비가 사라지고 확장 분포의 비만 남는다. 운동량을 새로 뽑는 단계는 $\pi(x,p)$ 의 $p$ 조건부분포에서 뽑는 것이라 확장 분포를 보존한다. 두 단계가 모두 $\pi(x,p)$ 를 보존하므로 $x$ 성분의 주변분포가 $\pi$ 다.

## 에너지 오차와 수락률

Leapfrog 는 [심플렉틱 적분기](symplectic-integrators.md)여서 $H$ 의 오차가 걸음 수에 비례해 쌓이지 않고 $O(\epsilon^2)$ 에 머문다. 그래서 수락률이 궤적의 길이 $L\epsilon$ 과 거의 무관하고 보폭 $\epsilon$ 으로만 정해진다. 목표가 $d$ 개의 독립 성분을 갖는 매끄러운 밀도이고 $d\to\infty$ 인 극한에서 점근적으로 최적인 수락률은 $0.651$ 이며 $\epsilon$ 은 $d^{-1/4}$ 에 비례해 줄여야 한다.[^1] 무작위 걷기 Metropolis 의 지수 $d^{-1/2}$ 와 견주면 차원에 따른 손실이 작다.

## U턴과 궤적 길이

$L$ 을 키우면 궤적이 멀리 가지만, Hamilton 흐름은 밀도가 큰 영역에서 주기적으로 돌아오므로 $L$ 이 궤적의 주기에 가까우면 도착점이 출발점 근처가 된다. No-U-Turn 표본추출(No-U-Turn sampler, NUTS)은 $L$ 을 고정하는 대신 궤적을 양쪽으로 배로 늘려 가며, 양 끝점의 위치 차와 끝점의 운동량이 이루는 내적이 음이 되면, 곧 궤적이 출발점 쪽으로 방향을 바꾸기 시작하면 멈춘다.[^2]

# 활용

- [Bayes 추론](bayesian-inference.md)의 계층모형. 모수와 초모수가 강하게 상관된 사후분포에서 좌표별 Gibbs 표본추출이나 무작위 걷기 제안보다 유효표본수가 크다.
- [Langevin 동역학](langevin-dynamics.md). $L=1$ 인 HMC 가 Langevin 제안에 수락 판정을 붙인 것이고, 운동량을 매번 버리는 대신 일부만 갱신하면 과감쇠 극한에서 Langevin 동역학이 된다.
- Hamilton 역학의 수치 적분. symplectic 적분기의 부피 보존이 수락확률에서 제안밀도의 비를 없애는 데 쓰인다.
- 격자 게이지 이론의 장 배치 표본추출. 이 분야에서 알고리즘이 처음 쓰였고 당시 이름은 혼성 Monte Carlo 였다.[^3]

[^1]: A. Beskos, N. Pillai, G. Roberts, J.-M. Sanz-Serna, A. Stuart, "Optimal tuning of the hybrid Monte Carlo algorithm", Bernoulli 19 (2013), 1501–1534. 확산 극한에서 최적 수락률 0.651 과 보폭 지수 d⁻¹ᐟ⁴.
[^2]: M. D. Hoffman, A. Gelman, "The No-U-Turn sampler: adaptively setting path lengths in Hamiltonian Monte Carlo", Journal of Machine Learning Research 15 (2014), 1593–1623.
[^3]: S. Duane, A. D. Kennedy, B. J. Pendleton, D. Roweth, "Hybrid Monte Carlo", Physics Letters B 195 (1987), 216–222.

# 연관 문서

## 선수지식

- [Hamilton 역학](hamiltonian-mechanics.md)
- [Markov 연쇄 Monte Carlo](markov-chain-monte-carlo.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #statistics #computation #differential_geometry
