# 경사하강법

# 개요

**경사하강법(gradient descent)** 은 함수가 가장 빨리 줄어드는 방향으로 조금씩 움직이기를 되풀이해 최솟점을 찾는 방법이다. 함수 $f(x)=x^2+\log(1+e^{x})$ 의 최솟점은 도함수가 $0$ 인 점이지만, 그 방정식은 $x$ 에 대해 식으로 풀리지 않는다. 경사하강법은 한 점에서 출발해 기울기의 반대쪽으로 조금 옮기고 그 자리에서 다시 기울기를 재기를 되풀이해, 방정식을 풀지 않고 최솟점에 다가간다.

# 직관

미분가능한 $f$ 의 최솟값을 찾는 방법은 $\nabla f(x)=0$ 을 푸는 것이다. $f(x)=x^2-3x$ 이면 $2x-3=0$ 이라 $x=3/2$ 가 나온다. 그런데 $f(x)=x^2+\log(1+e^{x})$ 에서는 방정식이 다음과 같다.

$$
2x+\frac{e^{x}}{1+e^{x}}=0
$$

$x$ 를 한쪽으로 모으면 다른 쪽에 $e^{x}$ 가 남아 일차항과 지수항이 한 등식에 묶여 $x$ 에 대해 풀리지 않는다. 식이 풀리지 않으니 한 점에서 출발해 $f$ 가 줄어드는 쪽으로 옮긴다. 단위벡터 $u$ 방향으로 $\delta$ 만큼 가면 $f(x+\delta u)\approx f(x)+\delta\thinspace\nabla f(x)^\top u$ 이고, 오른쪽을 가장 작게 하는 $u$ 는 $-\nabla f(x)/\Vert\nabla f(x)\Vert$ 이므로 기울기의 반대쪽으로 간다.

# 정의

고정 **학습률(learning rate)** $\eta\gt 0$ 에 대한 경사하강법은 $\mathbb{R}^n$ 에서 정의된 미분가능 함수 $f$ 와 출발점 $x_0$ 에 대한 다음 점화식이다.

$$
x_{k+1}=x_k-\eta\thinspace\nabla f(x_k),\qquad k=0,1,2,\dots
$$

**정류점(stationary point)** 은 $\nabla f(x)=0$ 인 점이다. 정지 조건은 $\Vert\nabla f(x_k)\Vert$ 가 허용오차 아래로 내려가는 것이고, 그때 $x_k$ 는 근사 정류점이다.

직관 절의 $f(x)=x^2+\log(1+e^{x})$ 에서 $f'(x)=2x+e^{x}/(1+e^{x})$ 이다. $x_0=0$, $\eta=0.4$ 이면 $f'(0)=0.5$ 이므로 $x_1=-0.2$ 이고, $f'(-0.2)\approx 0.0502$ 이므로 $x_2\approx-0.2201$ 이다. 기울기가 걸음마다 약 $1/10$ 로 줄고, 반복점은 정류점 $x^\star\approx-0.2223$ 에 다가간다.

$f$ 가 **L-smooth** 라는 것은 기울기가 $L$ -Lipschitz 라는 것, 곧 다음이 성립한다는 것이다.

$$
\left\lVert \nabla f(x)-\nabla f(y)\right\rVert\le L\left\lVert x-y\right\rVert\quad(\forall x,y)
$$

$f$ 가 $\mu$ **강볼록(strongly convex)** ($\mu\gt 0$ )이라는 것은 $f(x)-\frac{\mu}{2}\Vert x\Vert^2$ 이 볼록하다는 뜻이다. 미분가능한 $f$ 에서는 다음 부등식과 동치다.

$$
f(y)\thinspace \ge\thinspace f(x)+\nabla f(x)^\top (y-x)+\frac{\mu}{2}\left\lVert y-x\right\rVert^2\quad(\forall x,y)
$$

두 번 미분가능하면 두 조건은 [Hessian](hessian.md) 의 스펙트럼 조건 $\mu I\preceq\nabla^2f(x)\preceq LI$ 와 같다. **조건수(condition number)** 는 $\kappa=L/\mu$ 이고, 최솟값을 $f^\star$ , 최소점을 $x^\star$ 로 쓴다.

직관 절의 $f$ 에서 $s(x)=e^{x}/(1+e^{x})$ 로 두면 $f''(x)=2+s(x)(1-s(x))$ 이고 $0\lt s(1-s)\le 1/4$ 이다. 그래서 $f$ 는 $L=9/4$ 로 L-smooth 이고 $\mu=2$ 로 강볼록이며, $\kappa=9/8$ 이다. 위 예의 $\eta=0.4$ 는 $1/L=4/9$ 보다 조금 작다.

# 성질

## 하강 보조정리

$f$ 가 $L$ -smooth 이면 Taylor 잔차 항이 $L$ 로 통제된다.

$$
f(y)\le f(x)+\nabla f(x)^\top(y-x)+\frac{L}{2}\left\lVert y-x\right\rVert^2
$$

$y=x-\eta\nabla f(x)$ 를 넣으면 한 걸음의 개선량이 나온다.

$$
f(x_{k+1})\le f(x_k)-\eta\Bigl(1-\frac{L\eta}{2}\Bigr)\left\lVert \nabla f(x_k)\right\rVert^2
$$

따라서 $0\lt\eta\lt 2/L$ 이면 기울기가 $0$ 이 아닌 동안 함숫값이 엄격히 줄어들고, $\eta=1/L$ 에서 계수가 $1/(2L)$ 이다.

$$
f(x_{k+1})\le f(x_k)-\frac{1}{2L}\left\lVert \nabla f(x_k)\right\rVert^2
$$

## 비볼록 함수의 수렴

$f$ 가 $L$ -smooth 이고 아래로 유계이며 $\eta=1/L$ 이면, 위 부등식을 $k=0$ 부터 $K-1$ 까지 더해 망원합으로 정리하면 다음을 얻는다.

$$
\min_{0\le k\lt K}\left\lVert \nabla f(x_k)\right\rVert\thinspace \le\thinspace \sqrt{\frac{2L\bigl(f(x_0)-f^\star\bigr)}{K}}
$$

기울기 노름이 $K^{-1/2}$ 속도로 줄어든다. 전역 최소는 보장되지 않는다. 볼록성이 없으면 안장점 근방이나 국소 최소에 머문다.

## 엄격 안장점 성질

정류점 가운데 어느 것에 머무는지를 Hessian 으로 가른다. $\nabla f(x)=0$ 인 점 $x$ 마다 $\nabla^2f(x)$ 가 양정부호이거나 $\lambda\_{\min}(\nabla^2f(x))\lt 0$ 일 때 $f$ 가 **엄격 안장점 성질(strict saddle property)** 을 갖는다고 한다. 반양정부호이면서 특이한 정류점이 없다는 조건이다.

정리. $f$ 가 $L$ -smooth 이고 엄격 안장점 성질을 가지며 $\eta\lt 1/L$ 이면, 무작위로 고른 초기점에서 시작한 경사하강법이 엄격 안장점으로 수렴할 확률이 $0$ 이다[^3].

증명의 요지. 걸음 사상 $x\mapsto x-\eta\nabla f(x)$ 는 $\eta\lt 1/L$ 에서 미분동형이다. 엄격 안장점 $x^\ast$ 로 수렴하는 초기점 전체는 $x^\ast$ 에서 음의 [고윳값](eigenvalues.md) 방향을 뺀 안정 다양체에 들어가고 그 차원이 정의역보다 낮아 Lebesgue 측도가 $0$ 이다. 미분동형의 역상이 측도 $0$ 을 보존하므로 유한 번 거꾸로 올라간 집합도 측도 $0$ 이다.

확률 $0$ 은 수렴 속도를 말하지 않는다. 안장점 근방에서 기울기가 작아 걸음이 느려지고, 탈출에 걸리는 반복 횟수가 차원에 지수적으로 커지는 함수를 만들 수 있다. 기울기에 작은 무작위 섭동을 더하면 이 지연이 사라진다.

정리. $f$ 가 $L$ -smooth 이고 Hessian 이 $\rho$ -Lipschitz 이면, 섭동을 더한 경사하강법이 $\Vert\nabla f(x)\Vert\le\varepsilon$ 과 $\lambda\_{\min}(\nabla^2f(x))\ge-\sqrt{\rho\varepsilon}$ 을 만족하는 점에 $\varepsilon^{-2}$ 의 로그 배수 번 반복으로 도달한다[^4].

두 조건을 만족하는 점을 $\varepsilon$ **2차 정류점(second-order stationary point)** 이라 한다. 위 비볼록 수렴 정리가 주는 것은 첫 조건뿐이고, 둘째 조건이 안장점을 배제한다. [행렬 완성](matrix-completion.md)과 텐서 분해의 목적함수가 엄격 안장점 성질을 만족하므로 이 두 정리가 그 문제의 1차 방법 분석에 쓰인다.[^5]

## 볼록 함수의 O(1/k) 수렴

$f$ 가 볼록이고 $L$ -smooth 이며 최소점 $x^\star$ 가 존재할 때 $\eta=1/L$ 이면 다음이 성립한다.[^1]

$$
f(x_K)-f^\star\thinspace \le\thinspace \frac{L\left\lVert x_0-x^\star\right\rVert^2}{2K}
$$

증명은 갱신식을 대입해 최소점까지의 거리 제곱을 전개하고, 볼록성의 1 차 부등식으로 교차항을 막고, 하강 보조정리로 기울기 노름 항을 함숫값 감소량으로 바꾸어 다음을 얻는 데서 출발한다.

$$
\left\lVert x_{k+1}-x^\star\right\rVert^2\le \left\lVert x_k-x^\star\right\rVert^2-\frac{2}{L}\bigl(f(x_{k+1})-f^\star\bigr)
$$

$k=0$ 부터 $K-1$ 까지 더하면 $f(x_k)-f^\star$ 들의 합이 초기 거리 제곱의 $L/2$ 배 이하다. 함숫값이 단조감소하므로 $K$ 개의 항이 모두 $f(x_K)-f^\star$ 이상이고 위 부등식이 따른다. $\varepsilon$ 근사해에 필요한 반복 수는 $\varepsilon^{-1}$ 규모다.

## 강볼록 함수의 선형 수렴

$f$ 가 $\mu$ 강볼록이고 $L$ -smooth 이면 강볼록성에서 Polyak–Łojasiewicz 부등식(Polyak–Łojasiewicz inequality)이 따른다.

$$
\left\lVert \nabla f(x)\right\rVert^2\thinspace \ge\thinspace 2\mu\bigl(f(x)-f^\star\bigr)
$$

이를 $\eta=1/L$ 의 하강 보조정리에 대입하면 한 걸음마다 오차가 일정 비율로 줄어든다.[^1][^2]

$$
f(x_{k+1})-f^\star\thinspace \le\thinspace \Bigl(1-\frac{\mu}{L}\Bigr)\bigl(f(x_k)-f^\star\bigr)
\thinspace\Longrightarrow\thinspace
f(x_k)-f^\star\le\Bigl(1-\frac{\mu}{L}\Bigr)^{k}\bigl(f(x_0)-f^\star\bigr)
$$

$\varepsilon$ 근사해에 필요한 반복 수는 $\kappa\log(1/\varepsilon)$ 규모다. 반복점 자체도 같은 비율로 수축하므로 [축약사상 고정점 정리](banach-fixed-point.md)와 같은 구조다. 학습률을 $\eta=2/(\mu+L)$ 로 잡으면 수축 계수가 $(L-\mu)/(L+\mu)$ 로 개선된다.[^1]

## 한계와 개선

- 강볼록이고 $L$ -smooth 인 부류에서 어떤 1 차 방법도 조건수의 제곱근보다 좋은 의존성을 갖지 못한다. [Nesterov 가속법](nesterov-acceleration.md)이 이 하한을 달성한다.
- $\eta\gt 2/L$ 이면 이차함수에서도 발산한다. 실제로는 되추적 [선탐색](line-search.md)(backtracking line search)으로 $\eta$ 를 적응적으로 정한다.
- 미분 불가능한 볼록 함수에서는 기울기 대신 [부분미분](subdifferential.md)의 원소를 쓰고 수렴률이 $K^{-1/2}$ 로 떨어진다. 제약이 있으면 사영 경사법이나 [Lagrange 쌍대성](lagrange-duality.md)을 쓴다.
- 목적함수가 $N$ 개 항의 평균이면 한 걸음마다 무작위로 고른 항 하나나 작은 묶음의 기울기만 쓴다. 한 걸음의 비용이 $N$ 과 무관해지는 대신 기울기에 잡음이 섞이고, 고정 학습률에서는 최적점 주변의 잡음 구간까지만 내려간다. 이 변형이 [확률적 경사하강법](stochastic-gradient-descent.md)이다.

# 활용

## 이차함수에서의 수렴률

$$
f(x)=\frac{1}{2}\bigl(x_1^2+\gamma x_2^2\bigr),\qquad \gamma\gt 1
$$

여기서 $\mu=1$ , $L=\gamma$ 이고 $\eta=1/\gamma$ 이면 각 좌표가 독립으로 갱신된다.

$$
x_1^{(k)}=\Bigl(1-\frac{1}{\gamma}\Bigr)^{k} x_1^{(0)},\qquad x_2^{(k)}=0\quad(k\ge 1)
$$

곡률이 큰 좌표는 한 걸음에 끝나고 곡률이 작은 좌표가 속도를 결정하므로 수축 계수가 $1-1/\gamma=1-\mu/L$ 이 되어 위 정리와 일치한다. 학습률을 키워 $\eta\gt 1/\gamma$ 로 잡으면 $1-\eta\gamma$ 가 음수라 $x_2$ 의 부호가 걸음마다 바뀌고, 반복점이 골짜기 축을 가로질러 오간다. 보폭을 걸음마다 정확한 선탐색으로 정해도 수렴률은 조건수로 정해지고, 그 상한은 [Kantorovich 부등식](kantorovich-inequality.md)에서 나온다.

## 학습과 대규모 볼록 최적화

[선형회귀](linear-regression.md)와 로지스틱회귀의 학습, 신경망의 역전파 학습, [선형계획법](linear-programming.md)으로 다루기 어려운 대규모 볼록 문제의 1 차 해법, [행렬](matrices.md) 분해와 임베딩 학습에 쓰인다. 목적함수가 [볼록](convexity.md)이면 찾은 점이 전역 최소이고, 그렇지 않으면 초깃값, 학습률 일정, 정규화가 결과를 좌우한다. [최대가능도 추정](maximum-likelihood.md)처럼 확률모형의 목적함수를 최적화하는 문제에서도 기본 해법이다.

[^1]: R. Tibshirani, Gradient Descent (Convex Optimization 10-725 강의노트), Carnegie Mellon University. https://www.stat.cmu.edu/~ryantibs/convexopt/lectures/grad-descent.pdf
[^2]: M. Schmidt, Rates of Convergence: Linear Convergence of Gradient Descent (CPSC 540 강의노트), UBC. https://www.cs.ubc.ca/~schmidtm/Courses/540-W19/L5.pdf
[^3]: J. D. Lee, M. Simchowitz, M. I. Jordan, B. Recht, "Gradient Descent Only Converges to Minimizers", COLT 2016, http://proceedings.mlr.press/v49/lee16.html
[^4]: C. Jin, R. Ge, P. Netrapalli, S. M. Kakade, M. I. Jordan, "How to Escape Saddle Points Efficiently", ICML 2017, http://proceedings.mlr.press/v70/jin17a.html
[^5]: R. Ge, F. Huang, C. Jin, Y. Yuan, "Escaping From Saddle Points — Online Stochastic Gradient for Tensor Decomposition", COLT 2015, http://proceedings.mlr.press/v40/Ge15.html

# 연관 문서

## 선수지식

- [기울기 벡터](gradient.md)
- [볼록성](convexity.md)
- [기계학습 개관](machine-learning-overview.md)

## 더 알아보기

### 1차 방법의 변형

- [선탐색](line-search.md)
- [Nesterov 가속법](nesterov-acceleration.md)
- [공액기울기법](conjugate-gradient.md)
- [부분기울기법](subgradient-method.md)
- [근접 경사법](proximal-gradient-method.md)
- [거울 하강법](mirror-descent.md)
- [Frank–Wolfe 알고리즘](frank-wolfe.md)
- [확률적 경사하강법](stochastic-gradient-descent.md)
- [엑스트라그레이디언트 방법](extragradient-method.md)

### 다른 분야에서의 쓰임

- [다층 퍼셉트론](multilayer-perceptron.md)
- [변분 오토인코더](variational-autoencoder.md)
- [극값 탐색 제어](extremum-seeking-control.md)

#optimization #machine_learning #statistics
