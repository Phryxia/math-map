# 분산 축소 경사법

# 개요

**분산 축소 경사법(variance reduced gradient method)** 은 많은 항의 합으로 된 손실을 줄일 때, 매번 항 하나만 보고 내려가면서도 그 걸음이 흔들리지 않게 보정하는 방법이다. 데이터 $10^6$ 개의 평균 제곱오차를 줄이면서 한 걸음에 데이터 하나의 기울기만 쓰면 계산은 싸지만, 걸음 방향이 데이터마다 달라 최솟값 근처에서 계속 흔들리며 멈추지 않는다. 분산 축소 경사법은 예전에 계산해 둔 각 데이터의 기울기를 기억해 현재 기울기에서 빼고 그 평균을 더해, 최솟값에 가까워질수록 흔들림이 $0$ 으로 줄어들게 한다.

# 직관

[확률적 경사하강법](stochastic-gradient-descent.md)은 보폭 $\eta$ 를 고정하면 최소점 $x^\ast$ 에서 $\eta\sigma^2/\mu$ 규모의 거리를 두고 떠돈다. 그 $\sigma^2$ 이 어디서 오는지 다음 유한합에서 확인한다.

$$
F(x)=\frac{1}{N}\sum_{i=1}^N f_i(x)
$$

$x^\ast$ 에서 전체 기울기 $\nabla F(x^\ast)$ 는 $0$ 이지만, 이것은 $N$ 개의 값 $\nabla f_i(x^\ast)$ 의 평균이 $0$ 이라는 뜻일 뿐이다. 항 하나를 무작위로 골라 그 기울기를 쓰면 제곱의 평균이 $\sigma^2$ 으로 남아 있어서, $x^\ast$ 에 도착한 뒤에도 걸음이 멈추지 않는다.

$f_1(x)=(x-1)^2/2$, $f_2(x)=(x-3)^2/2$ 이면 $x^\ast=2$ 에서 $\nabla f_1(2)=1$, $\nabla f_2(2)=-1$ 이고 $\sigma^2=1$ 이다. 보폭 $1/2$ 로 하나를 골라 걸으면 $x^\ast=2$ 에서 $1.5$ 나 $2.5$ 로 간다.

개별 기울기가 $x^\ast$ 에서 $0$ 이 아니라서 막혔으니 그 값을 미리 재 둔다. 기준점 $\tilde x$ 에서 모든 항의 기울기를 한 번 계산해 전체 평균 $\nabla F(\tilde x)$ 를 들고 있으면, 표본 $i$ 에 대해 $\nabla f_i(x)-\nabla f_i(\tilde x)+\nabla F(\tilde x)$ 를 쓸 수 있다. $i$ 에 대한 기댓값은 뒤의 두 항이 상쇄되어 $\nabla F(x)$ 그대로다.

그런데 $x$ 와 $\tilde x$ 가 둘 다 $x^\ast$ 에 가까워지면 앞의 두 항이 서로 가까워져 차이가 $0$ 으로 줄고, 남는 $\nabla F(\tilde x)$ 도 $0$ 으로 간다. 그래서 $\sigma^2$ 에 해당하는 양이 거리와 함께 줄고 고정 보폭으로도 멈출 수 있다.

위의 두 항에서는 $\nabla f_i(x)=x-a_i$($a_1=1$, $a_2=3$)이므로 $(x-a_i)-(\tilde x-a_i)+(\tilde x-2)=x-2$ 가 되어, 어느 항을 골라도 전체 기울기 $\nabla F(x)$ 와 같다. 두 항의 곡률이 같아서 차이가 정확히 상쇄된다.

# 정의

## 유한합 문제

다음 문제를 유한합 문제라 한다.

$$
\min_x F(x)=\frac{1}{N}\sum_{i=1}^N f_i(x)
$$

각 $f_i$ 는 자료 한 점의 손실이고, $F$ 가 $\mu$ 강볼록이며 각 $\nabla f_i$ 가 $L$ -Lipschitz 라고 가정한다. 조건수(condition number)는 $\kappa=L/\mu$ 다. 직관 절의 두 항은 $N=2$, $\mu=L=1$, $\kappa=1$ 인 경우다.

## SVRG

**SVRG(stochastic variance reduced gradient)** 는 기준점 $\tilde x$ 를 바깥 반복마다 한 번 갱신하고, 그 안에서는 다음 추정량 $v_k$ 로 $m$ 번 걷는다. 바깥 반복 하나가 전체 기울기를 한 번 계산하므로 이를 **에폭(epoch)** 이라 한다.

$$
v_k=\nabla f_{i_k}(x_k)-\nabla f_{i_k}(\tilde x)+\nabla F(\tilde x)
$$

한 걸음은 다음과 같다.

$$
x_{k+1}=x_k-\eta\thinspace v_k
$$

$i_k$ 는 $1,\dots,N$ 에서 균등하게 뽑는다. 전체 기울기 $\nabla F(\tilde x)$ 는 에폭 시작에서 $N$ 번의 계산으로 한 번 구하고 에폭 내내 다시 쓴다.

직관 절의 두 항에서 $\tilde x=x_0=0$, $\eta=1/2$ 로 두면 $\nabla F(0)=-2$ 다. $i_0=1$ 이면 $v_0=(0-1)-(0-1)-2=-2$ 이고 $x_1=1$ 이다. $i_1=2$ 이면 $v_1=(1-3)-(0-3)-2=-1$ 이고 $x_2=1.5$ 다.

```javascript
// SVRG. 에폭마다 기준점에서 전체 기울기를 한 번 계산한다
let anchor = x0
for (let s = 0; s < epochs; s++) {
  const fullGrad = mean(indices(N).map((i) => grad(i, anchor)))
  let x = anchor
  for (let k = 0; k < m; k++) {
    const i = uniform(N)
    const v = sub(add(grad(i, x), fullGrad), grad(i, anchor))
    x = sub(x, scale(eta, v))
  }
  anchor = x
}
```

## SAGA

**SAGA** 는 항마다 기울기 하나를 표에 들고 있다. 표본 $i_k$ 를 뽑아 다음 추정량 $v_k$ 로 걷는다.

$$
v_k=\nabla f_{i_k}(x_k)-g_{i_k}+\frac{1}{N}\sum_{j=1}^N g_j
$$

걸은 뒤에는 그 항의 표만 $g_{i_k}\leftarrow\nabla f_{i_k}(x_k)$ 로 바꾼다.

직관 절의 두 항에서 표를 $x_0=0$ 의 기울기 $(g_1,g_2)=(-1,-3)$ 으로 채우고 $\eta=1/2$ 로 둔다. $i_0=1$ 이면 $v_0=-1-(-1)-2=-2$ 이고 $x_1=1$ 이며 $g_1$ 은 $-1$ 그대로다. $i_1=2$ 이면 $v_1=-2-(-3)-2=-1$ 이고 $x_2=1.5$ 이며 $g_2\leftarrow-2$ 다.

# 성질

## 불편성과 분산

$i_k$ 에 대한 [조건부 기댓값](conditional-expectation.md)에서 SVRG 의 보정항은 상쇄된다.

$$
\mathbb E\lbrack v_k\mid x_k\rbrack=\nabla F(x_k)-\nabla F(\tilde x)+\nabla F(\tilde x)=\nabla F(x_k)
$$

분산은 $\nabla f_i$ 의 Lipschitz 성질로 거리에 묶인다.

$$
\mathbb E\Vert v_k-\nabla F(x_k)\Vert^2\le 2L^2\bigl(\Vert x_k-x^\ast\Vert^2+\Vert\tilde x-x^\ast\Vert^2\bigr)
$$

확률적 경사하강법에서 상수로 남던 $\sigma^2$ 이 여기서는 거리의 제곱으로 바뀐다. 두 거리가 $0$ 으로 가면 분산도 함께 간다.

## 강볼록 손실의 수렴률

$\eta=\Theta(1/L)$ 과 $m=\Theta(\kappa)$ 로 두면 SVRG 의 에폭마다 $\mathbb E\lbrack F(\tilde x)-F^\ast\rbrack$ 가 상수 배로 줄어든다[^1].

증명의 요지는 다음과 같다. 한 걸음의 거리 점화식에 위의 분산 한계를 넣으면, 에폭 안의 걸음을 더한 결과가 $\eta m\mu$ 꼴의 수축 인자와 $\eta L^2 m$ 꼴의 증가 항으로 갈린다. $\eta$ 를 $1/L$ 규모로, $m$ 을 $\kappa$ 규모로 잡으면 수축이 증가를 이긴다.

에폭 하나의 비용은 전체 기울기 $N$ 번과 내부 반복 $m=\Theta(\kappa)$ 번이고, 에폭 수가 $O(\log(1/\varepsilon))$ 이므로 전체가 $O\bigl((N+\kappa)\log(1/\varepsilon)\bigr)$ 이다. SAGA 도 같은 복잡도를 갖는다[^2].

## 기억 용량

SAGA 는 표의 평균을 갱신된 항의 차이만 더해 유지하므로 한 걸음의 비용이 $N$ 과 무관하다. 기준점을 따로 두지 않는 대신 표 $\lbrace g_j\rbrace$ 를 유지한다.

SAGA 는 항별 기울기 $N$ 개를 저장하므로 차원 $d$ 에서 $O(Nd)$ 가 든다. 손실이 $f_i(x)=\ell(\langle a_i,x\rangle)$ 꼴이면 기울기가 $\ell'(\langle a_i,x\rangle)\thinspace a_i$ 이므로 스칼라 $N$ 개만 저장해 $O(N)$ 으로 줄어든다. 선형모형과 로지스틱 손실이 이 꼴이다.

SVRG 는 기준점과 그 전체 기울기만 들고 있어 $O(d)$ 로 끝나지만, 에폭마다 $N$ 번의 계산을 다시 치른다.

## 유한합이라는 제약

두 방법 모두 항의 개수 $N$ 이 유한하고 같은 항을 다시 방문할 수 있다는 것에 기댄다. 표본이 끝없이 새로 들어오는 경우에는 기억해 둘 $\nabla f_i$ 가 없어 분산 축소가 작동하지 않고, 확률적 경사하강법의 보폭 일정으로 돌아간다.

# 활용

- 경험위험 최소화(empirical risk minimization). 자료 $N$ 개의 평균 손실을 정확도 높게 최소화하는 문제에서 쓰인다. 정규화된 [선형회귀](linear-regression.md)와 [로지스틱 회귀](logistic-regression.md)가 강볼록 가정을 만족하는 예다.
- 조건수와 자료 수 견주기. $\kappa$ 가 $N$ 보다 작으면 비용이 $O(N\log(1/\varepsilon))$ 에 가까워져, 오차를 10 분의 1 로 줄이는 비용이 전체 기울기 계산 몇 번 규모다. $\kappa$ 가 $N$ 보다 훨씬 크면 이득이 줄고 [Nesterov 가속법](nesterov-acceleration.md)과 결합한 형태를 쓴다.
- 비볼록 손실. 강볼록성을 빼면 기하급수 수렴은 사라지지만, 기울기 노름을 $\varepsilon$ 아래로 내리는 비용이 확률적 경사하강법보다 작다는 결과가 있다[^3]. 심층 신경망에서는 미니배치가 이미 분산을 줄이고 기준점이 금방 낡아 이득이 작다.
- 적응적 보폭과 함께 쓰기. 좌표별 보폭을 쓰는 [적응적 경사 방법](adaptive-gradient-methods.md)과 분산 축소는 서로 다른 항을 손보므로 함께 쓸 수 있다.

[^1]: Rie Johnson, Tong Zhang, "Accelerating Stochastic Gradient Descent using Predictive Variance Reduction", *Advances in Neural Information Processing Systems* 26 (2013). SVRG 의 정의와 강볼록 손실의 기하급수 수렴. https://papers.nips.cc/paper_files/paper/2013/hash/ac1dd209cbcc5e5d1c6e28598e8cbbe8-Abstract.html
[^2]: Aaron Defazio, Francis Bach, Simon Lacoste-Julien, "SAGA: A Fast Incremental Gradient Method With Support for Non-Strongly Convex Composite Objectives", *Advances in Neural Information Processing Systems* 27 (2014). SAGA 의 정의, 불편성, 같은 복잡도. https://papers.nips.cc/paper_files/paper/2014/hash/ede7e2b6d13a41ddf9f4bdef84fdc737-Abstract.html
[^3]: Sashank J. Reddi, Ahmed Hefny, Suvrit Sra, Barnabás Póczós, Alexander J. Smola, "Stochastic Variance Reduction for Nonconvex Optimization", *Proceedings of the 33rd International Conference on Machine Learning* (2016). 비볼록 유한합에서 SVRG 의 기울기 노름 수렴률. https://proceedings.mlr.press/v48/reddi16.html

# 연관 문서

## 선수지식

- [확률적 경사하강법](stochastic-gradient-descent.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #machine_learning #probability
