# Whitney 매장 정리

# 개요

**Whitney 매장 정리(Whitney embedding theorem)** 는 좌표 조각을 이어 붙여 정의한 매끄러운 도형이 언제나 충분히 큰 유클리드 공간 안에 겹침 없이 놓인다는 정리다. 구면은 처음부터 $\mathbb R^3$ 안에 주어지지만, 좌표근방들의 모음인 아틀라스로만 정의한 [다양체](manifolds.md)에는 전역 좌표가 없고 좌표 사상 하나는 자기 근방 밖에서 정의되지 않는다. 이 정리는 좌표 사상 여러 개를 [단위분할](partitions-of-unity.md)로 묶어 한 벡터로 늘어놓고 차원을 줄여, $n$ 차원 다양체를 $\mathbb R^{2n}$ 에 넣는다.

# 직관

[원환면](torus.md)이나 구면은 처음부터 $\mathbb R^3$ 의 부분집합으로 주어졌으므로 유클리드 공간 안에 놓여 있다. 아틀라스로 정의한 다양체에는 그런 전역 좌표가 없다. 좌표근방 $(U,\varphi)$ 하나를 보면 $\varphi\colon U\to\mathbb R^n$ 은 $U$ 위에서 단사이고 미분도 단사이지만 $U$ 밖에서는 정의되지 않는다. 좌표 사상 하나로는 다양체 전체를 유클리드 공간에 넣지 못한다.

좌표근방을 유한 개 골라 그 사상들을 한 벡터로 늘어놓는다. $M$ 이 콤팩트이면 유한 개 좌표근방 $U\_1,\dots,U\_k$ 로 덮을 수 있고, 그 덮개에 종속된 단위분할 $\rho\_1,\dots,\rho\_k$ 를 잡아 $\rho\_i\varphi\_i$ 를 $U\_i$ 밖에서 $0$ 으로 연장하면 $M$ 전체에서 매끄럽다. 이것들과 $\rho\_i$ 를 함께 늘어놓은 사상이 $M$ 을 $\mathbb R^{k(n+1)}$ 로 보내고, 각 점에서 $\rho\_i(p)\gt 0$ 인 $i$ 를 하나 잡으면 그 좌표가 $p$ 를 복원하므로 단사다. 차원은 $k(n+1)$ 로 커지지만 매장이 하나 나온다.

# 정의

## 몰입과 매장

매끄러운 사상 $F\colon M\to N$ 이 모든 $p$ 에서 $dF\_p$ 가 단사이면 $F$ 를 **몰입(immersion)** 이라 한다. 몰입이면서 $F$ 가 $M$ 에서 상 $F(M)$ 위로 위상동형이면 **매장(embedding)** 이라 한다. 매장의 상은 $N$ 의 부분다양체다. 원을 평면에 넣는 $t\mapsto(\cos t,\sin t)$ 는 매장이고, $t\mapsto(t^2,t^3)$ 은 $t=0$ 에서 미분이 $0$ 이라 몰입이 아니다.

$F$ 가 단사인 몰입이어도 매장이 아닐 수 있다. $\mathbb R$ 에서 $\mathbb R^2$ 로 가는 단사 몰입의 상이 자기 자신에 한없이 가까워지면 상의 부분공간 위상이 $\mathbb R$ 의 위상과 다르다.

# 성질

## 정리의 진술

모든 $n$ 차원 매끄러운 다양체는 $\mathbb R^{2n}$ 에 매장되고, $n\ge 2$ 에서 $\mathbb R^{2n-1}$ 에 몰입한다.[^1] $\mathbb R^{2n+1}$ 매장을 주는 약한 판본을 약한 Whitney 매장 정리(weak Whitney embedding theorem)라 한다.

## 콤팩트 다양체의 매장

콤팩트 $n$ 차원 다양체는 어떤 $\mathbb R^N$ 에 매장된다.

증명의 요지. 유한 덮개 $U\_1,\dots,U\_k$ 와 그에 종속된 단위분할 $\rho\_i$ 를 잡고

$$
F(p)=\bigl(\rho\_1(p)\varphi\_1(p),\dots,\rho\_k(p)\varphi\_k(p),\thinspace\rho\_1(p),\dots,\rho\_k(p)\bigr)\in\mathbb R^{k(n+1)}
$$

로 둔다. 각 항이 매끄러우므로 $F$ 가 매끄럽다. $F(p)=F(q)$ 라 하고 $\rho\_i(p)\gt 0$ 인 $i$ 를 잡으면 $\rho\_i(q)=\rho\_i(p)\gt 0$ 이라 $p,q$ 가 모두 $U\_i$ 에 있고 $\varphi\_i(p)=\varphi\_i(q)$ 에서 $p=q$ 가 나오므로 $F$ 는 단사다.

같은 $i$ 에서 $\rho\_i$ 가 $p$ 의 근방에서 양수이므로 그 근방에서 $\varphi\_i$ 를 복원할 수 있고 $dF\_p$ 도 단사다. $M$ 이 콤팩트이므로 단사 연속사상 $F$ 는 상 위로 위상동형이다.

## 차원 내리기

$M$ 이 $\mathbb R^N$ 에 매장되어 있고 $N\gt 2n+1$ 이면 어떤 방향으로 사영해 $\mathbb R^{N-1}$ 로 내릴 수 있다.

증명의 요지. 방향을 [실사영공간](real-projective-space.md) $\mathbb{RP}^{N-1}$ 의 점으로 보고, 두 종류의 나쁜 방향을 센다. 서로 다른 두 점 $p\ne q$ 를 잇는 방향은 사상

$$
\sigma(p,q)=\lbrack p-q\rbrack\in\mathbb{RP}^{N-1}
$$

의 상이고 정의역의 차원이 $2n$ 이다. 접벡터의 방향은 영단면을 뺀 [접다발](tangent-bundle.md)에서 오는 사상의 상이고 정의역의 차원이 $2n$ 이다. $2n\lt N-1$ 이면 [Sard 정리](sard-theorem.md)로 두 상이 모두 측도 $0$ 이므로 둘 다 피하는 방향이 있다.

그 방향으로 사영하면 두 점이 겹치지 않고 접벡터도 죽지 않아 매장이 유지된다. 이 단계를 반복하면 $\mathbb R^{2n+1}$ 까지 내려간다.

## 2n 으로 내리는 단계

$\mathbb R^{2n+1}$ 에서 한 번 더 사영하면 위 논법의 부등식이 $2n\lt 2n$ 이 되어 성립하지 않고, 사영한 상에 이중점이 남는다. 일반 위치에서 이중점은 [횡단](transversality.md) 교차이고 유한 개다. 두 이중점을 잇는 두 경로가 만드는 원판을 따라 한쪽 판을 밀어 이중점 쌍을 없애는 조작이 Whitney 트릭(Whitney trick)이고, $n\ge 3$ 에서 이것으로 이중점을 모두 지운다.[^1] $n=1,2$ 에서는 원과 닫힌 곡면을 $\mathbb R^2$, $\mathbb R^4$ 에 넣는 매장을 직접 만든다.

## 최적성

차원 $2n$ 을 더 내릴 수 없는 다양체가 있다. 실사영평면 $\mathbb{RP}^2$ 는 $\mathbb R^4$ 에 매장되지만 $\mathbb R^3$ 에는 매장되지 않고, $\mathbb{RP}^{2^k}$ 가 $\mathbb R^{2^{k+1}-1}$ 에 매장되지 않는다. 장애는 [Stiefel–Whitney 류](stiefel-whitney-classes.md)가 주는 조건으로 나타난다([특성류](characteristic-classes.md)).

## 비콤팩트 다양체

콤팩트가 아닌 다양체에는 유한 덮개가 없어서 위의 $F$ 를 그대로 만들면 좌표가 무한히 많아진다. 정리의 진술은 그래도 성립하지만, 증명은 유한 덮개 대신 국소유한한 덮개를 쓰고 고유 함수(proper function), 곧 콤팩트 집합의 역상이 콤팩트인 함수를 좌표 하나로 덧붙여 상이 닫힌집합이 되게 한다. 둘째 가산 다양체는 [파라콤팩트 공간](paracompact-spaces.md)이라 그런 덮개와 단위분할이 있다.

# 활용

- 단위분할의 용례. 국소에서만 정의된 좌표 사상들을 전역 사상 하나로 묶는 구성이 단위분할을 쓰는 표준 꼴이다.
- 추상 다양체와 부분다양체. 다양체를 지도책으로 정의한 것과 $\mathbb R^N$ 의 부분다양체로 정의한 것이 같은 대상을 준다.
- [Riemann 계량](riemannian-metrics.md)의 존재. $M$ 을 $\mathbb R^N$ 에 매장하고 유클리드 내적을 당겨 오면 계량을 얻는다. 매장을 등거리로 만드는 것은 [Nash 매장 정리](nash-embedding-theorem.md)이고 훨씬 큰 차원을 쓴다.
- 특성류의 제약. 접다발의 Stiefel–Whitney 류가 매장 차원의 하한을 주므로 매장 문제가 코호몰로지 계산으로 바뀐다.

[^1]: H. Whitney, *Differentiable manifolds*, Ann. of Math. **37** (1936), 645–680 이 R²ⁿ⁺¹ 매장을 주었고, H. Whitney, *The self-intersections of a smooth n-manifold in 2n-space*, Ann. of Math. **45** (1944), 220–246 이 이중점을 없애 R²ⁿ 으로 내렸다.

# 연관 문서

## 선수지식

- [Sard 정리](sard-theorem.md)
- [단위분할](partitions-of-unity.md)
- [접다발](tangent-bundle.md)

## 더 알아보기

- [Nash 매장 정리](nash-embedding-theorem.md)

#differential_geometry #topology #algebraic_topology
