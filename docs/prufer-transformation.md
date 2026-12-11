# Prüfer 변환

# 개요

**Prüfer 변환(Prüfer transformation)** 은 2계 선형 미분방정식의 해를 각도와 크기로 바꿔 적는 좌표 변환이다. $-u''=\lambda u$, $u(0)=0$ 의 해는 $\lambda$ 가 커질수록 구간 $(0,\pi)$ 안의 영점이 늘어나는데, 계수가 위치에 따라 바뀌는 방정식에서는 해를 식으로 적을 수 없어 영점을 세기 어렵다. Prüfer 변환은 영점의 개수를 각도가 $\pi$ 의 배수를 몇 번 지났는지로 바꾸고, 그 각도는 1계 방정식 하나로 계산된다.

# 직관

[Sturm–Liouville 이론](sturm-liouville.md)의 줄 문제 $-u''=\lambda u$, $u(0)=u(\pi)=0$ 에서 고윳값을 찾으려 한다. $u(0)=0$, $u'(0)=1$ 로 시작하면 해는 $u(x)=\sin(\sqrt\lambda\thinspace x)/\sqrt\lambda$ 다. $\lambda=1$ 이면 영점이 $\pi$ 에 닿아 고윳값이다. $\lambda=2.25$ 이면 영점이 $2\pi/3$ 에 하나 있고 $u(\pi)=-2/3$ 이다. $\lambda=4$ 이면 영점이 $\pi/2$ 와 $\pi$ 에 있어 다시 고윳값이다.

$\lambda$ 를 키우면 영점이 왼쪽으로 움직이고, 새 영점은 오른쪽 끝 $\pi$ 에서 하나씩 들어온다. 영점이 $\pi$ 에 닿는 순간이 고윳값이므로 $n$ 번째 고윳값을 찾으려면 $(0,\pi)$ 안의 영점을 세면 된다. 계수가 변하는 방정식에서는 해를 수치로 풀어 $u$ 의 부호 변화를 세야 하고, 영점이 구간 안에서 둘씩 생기거나 사라지지 않는다는 보장도 없다.

$u$ 하나만 보지 않고 평면의 점 $(u',u)$ 를 본다. 해가 $0$ 이 아니면 $u$ 와 $u'$ 이 동시에 $0$ 일 수 없으므로 이 점은 원점을 지나지 않고, $u=0$ 인 순간은 점이 가로축 위에 있는 순간이다. 그 순간 $u'$ 이 양수면 $u$ 가 커지고 음수면 $u$ 가 작아지므로, 점은 가로축을 반시계 방향으로만 가로지른다. 그래서 점의 각도 $\theta$ 는 $\pi$ 의 배수를 거꾸로 지나지 않고, $(0,x\rbrack$ 의 영점 수는 $\theta$ 가 지난 $\pi$ 의 배수의 개수다.

위 해에서는 다음이 성립한다.

$$
\tan\theta=\frac{u}{u'}=\frac{\tan(\sqrt\lambda\thinspace x)}{\sqrt\lambda}
$$

$\lambda=1$ 이면 $\theta=x$ 이고 $\theta(\pi)=\pi$ 다. $\lambda=4$ 이면 $\theta(\pi/2)=\pi$, $\theta(\pi)=2\pi$ 다. 고윳값 $n^2$ 은 $\theta(\pi)=n\pi$ 가 되는 $\lambda$ 이고, 영점 세기가 끝값 $\theta(\pi)$ 하나를 읽는 일로 바뀐다.

# 정의

## Prüfer 변수

구간 $\lbrack a,b\rbrack$ 에서 $p\gt 0$, $w\gt 0$ 이고 $p,q,w$ 가 연속인 방정식

$$
-\bigl(pu'\bigr)'+qu=\lambda\thinspace w\thinspace u
$$

의 실수해 $u\ne 0$ 에 대해 다음을 만족하는 $r\gt 0$ 과 연속함수 $\theta$ 를 **Prüfer 변수(Prüfer variables)** 라 한다.

$$
u=r\sin\theta,\qquad pu'=r\cos\theta
$$

$r=\sqrt{u^2+(pu')^2}$ 이고, $\theta$ 는 $\pi$ 의 정수배만큼의 차이를 빼고 정해진다. 직관 절의 해는 $p=w=1$, $q=0$ 인 경우이고 $r\cos\theta=\cos(\sqrt\lambda\thinspace x)$, $r\sin\theta=\sin(\sqrt\lambda\thinspace x)/\sqrt\lambda$ 다.

## Prüfer 방정식

$u=r\sin\theta$ 와 $pu'=r\cos\theta$ 를 미분해 방정식에 넣으면 다음이 나온다.

$$
\theta'=\frac{1}{p}\cos^2\theta+(\lambda w-q)\sin^2\theta
$$

$$
\frac{r'}{r}=\Bigl(\frac1p-(\lambda w-q)\Bigr)\sin\theta\cos\theta
$$

이 두 식을 **Prüfer 방정식(Prüfer equations)** 이라 한다. 첫 식에는 $r$ 이 없으므로 $\theta$ 는 1계 방정식 하나로 정해진다. $r$ 은 $\theta$ 를 구한 뒤 둘째 식을 적분해 $r(x)=r(a)\exp\int_a^x(\cdots)\thinspace dt$ 로 얻는다. 직관 절의 예에서 첫 식은 $\theta'=\cos^2\theta+\lambda\sin^2\theta$ 이고, $\lambda=1$ 이면 $\theta'=1$ 이라 $\theta=x$ 다.

## 경계조건의 각도

분리된 경계조건 $\alpha_1u(a)+\alpha_2u'(a)=0$ 은 점 $(pu',u)$ 가 원점을 지나는 직선 하나 위에 있다는 조건이므로 각도 하나 $\theta(a)=\alpha$, $0\le\alpha\lt\pi$ 로 적힌다. 오른쪽 끝의 조건도 같은 방법으로 $\theta(b)\equiv\beta\pmod\pi$, $0\lt\beta\le\pi$ 로 적힌다. 직관 절의 $u(0)=u(\pi)=0$ 은 $\alpha=0$, $\beta=\pi$ 다.

# 성질

## 영점과 각도

$u(x_0)=0$ 일 필요충분조건은 $\theta(x_0)$ 가 $\pi$ 의 정수배인 것이다. 그 점에서 $\sin\theta=0$ 이므로 Prüfer 방정식이 $\theta'(x_0)=1/p(x_0)\gt 0$ 을 준다. 따라서 $\theta$ 는 $k\pi$ 를 증가하는 방향으로만 지나고, 한 번 $k\pi$ 를 넘으면 다시 $k\pi$ 아래로 내려가지 않는다. $\theta(a)\in\lbrack 0,\pi)$ 이면 $(a,x\rbrack$ 에 있는 $u$ 의 영점 수는 $\theta(x)\ge k\pi$ 인 양의 정수 $k$ 의 개수다.

## 고윳값에 대한 단조성

$\theta(a;\lambda)=\alpha$ 로 고정하면 $x\in(a,b\rbrack$ 마다 $\theta(x;\lambda)$ 는 $\lambda$ 에 대해 순증가하고 연속이다.[^1] Prüfer 방정식의 우변이 $\lambda$ 에 대해 증가하므로($\partial/\partial\lambda=w\sin^2\theta\ge 0$) 1계 방정식의 비교 정리에서 $\lambda\lt\mu$ 이면 $\theta(x;\lambda)\le\theta(x;\mu)$ 다. 등호는 $\sin\theta$ 가 구간에서 항등적으로 $0$ 일 때만 가능하고, 영점과 각도 절에 따라 그런 일은 없다.

또 다음 극한이 성립한다.

$$
\lim_{\lambda\to-\infty}\theta(b;\lambda)=0,\qquad \lim_{\lambda\to\infty}\theta(b;\lambda)=\infty
$$

$\lambda$ 가 매우 작으면 $\sin\theta$ 가 $0$ 에서 먼 곳에서 $\theta'$ 이 크게 음수가 되어 $\theta$ 가 $0$ 쪽으로 밀리고, 영점과 각도 절에 따라 $0$ 아래로는 내려가지 않는다. 직관 절의 예에서 $\lambda=-\kappa^2$ 이면 $\tan\theta=\tanh(\kappa x)/\kappa$ 이므로 $\theta(\pi;\lambda)\to 0$ 이다.

## Sturm 진동정리의 증명

정규 Sturm–Liouville 문제의 고윳값 $\lambda_n$ 은 다음 방정식의 해다.

$$
\theta(b;\lambda_n)=\beta+(n-1)\pi,\qquad n=1,2,3,\dots
$$

$\theta(b;\lambda)$ 가 $0$ 에서 $\infty$ 까지 순증가하는 연속함수이므로 각 $n$ 에 해가 꼭 하나 있다. 그래서 고윳값은 $\lambda_1\lt\lambda_2\lt\cdots\to\infty$ 이다. $\theta$ 가 $a$ 에서 $\alpha\lt\pi$ 로 시작해 $b$ 에서 $\beta+(n-1)\pi$ 로 끝나므로 $(a,b)$ 안에서 지나는 $\pi$ 의 배수는 $\pi,2\pi,\dots,(n-1)\pi$ 이고, 고유함수 $u_n$ 의 영점은 $(a,b)$ 에 정확히 $n-1$ 개다. Sturm–Liouville 이론의 Sturm 진동정리(Sturm oscillation theorem)가 이렇게 증명된다.

## Sturm 비교정리

두 방정식 $-(p_1u')'+q_1u=0$, $-(p_2v')'+q_2v=0$ 이 $p_1\ge p_2\gt 0$, $q_1\ge q_2$ 를 만족하고 $\theta_1(a)=\theta_2(a)$ 이면 $(a,b\rbrack$ 에서 $\theta_1\le\theta_2$ 다. 첫 방정식의 Prüfer 방정식 우변이 둘째의 우변 이하이기 때문이다. 따라서 $v$ 는 $u$ 보다 영점이 적지 않고, $u$ 의 연속한 두 영점 사이에 $v$ 의 영점이 적어도 하나 있다. 이것이 **Sturm 비교정리(Sturm comparison theorem)** 다.

## 고윳값의 점근식

$\lambda\to\infty$ 에서 $n$ 번째 고윳값은 다음을 만족한다.[^1]

$$
\lambda_n=\left(\frac{n\pi}{\int_a^b\sqrt{w/p}\thinspace dx}\right)^2+O(1)
$$

$\lambda$ 가 크면 Prüfer 방정식의 우변에서 $\lambda w\sin^2\theta$ 와 $\cos^2\theta/p$ 가 주된 항이다. 변수를 바꿔 이 두 항의 크기를 맞춘 수정 Prüfer 변환(modified Prüfer transformation)에서는 각도의 평균 증가율이 $\sqrt{\lambda w/p}$ 가 되어 $\theta(b;\lambda)\approx\sqrt\lambda\int_a^b\sqrt{w/p}\thinspace dx$ 다. 직관 절의 예는 $\int_0^\pi 1\thinspace dx=\pi$ 이므로 $\lambda_n=n^2$ 과 맞는다.

# 활용

- 고윳값의 수치 계산. $\theta(b;\lambda)$ 를 1계 방정식의 수치해로 구하고 $\theta(b;\lambda)-\beta-(n-1)\pi$ 의 부호로 [이분법](bisection-method.md)(bisection method)을 돌리면 $n$ 번째 고윳값만 골라 구할 수 있다. [사격법](shooting-method.md)으로 $u(b;\lambda)=0$ 을 풀 때는 영점을 세어 몇 번째 고윳값인지 가려야 하는데, Prüfer 각도는 그 수를 끝값 하나로 준다. SLEIGN 같은 Sturm–Liouville 풀이 프로그램이 수정 Prüfer 변환을 쓴다.
- 진동 판정. 반직선 $\lbrack a,\infty)$ 에서 $\theta(x;\lambda)$ 가 $x\to\infty$ 일 때 무한히 커지는지로 해가 영점을 무한히 많이 갖는지 판정한다. 특이 끝점이 있는 작용소는 [극한점·극한원 분류](limit-point-limit-circle.md)로 경계조건을 정한 뒤, 이 판정으로 어떤 $\lambda$ 아래에 고윳값이 유한 개뿐인지를 가른다.
- 비선형 고윳값 문제. [분기 이론](bifurcation-theory.md)에서 Rabinowitz 정리의 가지 위 해가 영점을 정확히 $k-1$ 개 갖는다는 것은 영점 수가 연속 변형에서 보존된다는 데서 나오고, 영점 수를 각도로 세는 것이 이 Prüfer 각도다.

```javascript
// n 번째 고윳값을 Prüfer 각도의 이분법으로 구한다
function eigenvalue(n, p, q, w, a, b, alpha, beta, lo, hi) {
  const target = beta + (n - 1) * Math.PI;
  const thetaAtB = (lambda) =>
    solveODE(
      (x, th) => Math.cos(th) ** 2 / p(x) + (lambda * w(x) - q(x)) * Math.sin(th) ** 2,
      a, b, alpha,
    );
  while (hi - lo > 1e-10) {
    const mid = (lo + hi) / 2;
    if (thetaAtB(mid) < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
```

[^1]: H. Prüfer, *Neue Herleitung der Sturm–Liouvilleschen Reihenentwicklung stetiger Funktionen*, Math. Ann. **95** (1926), 499–518. 단조성, 극한, 점근식의 표준 서술은 E. A. Coddington, N. Levinson, *Theory of Ordinary Differential Equations*, McGraw–Hill (1955) 8 장이다.

# 연관 문서

## 선수지식

- [Sturm–Liouville 이론](sturm-liouville.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #computation #functional_analysis
