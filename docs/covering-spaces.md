# 덮개공간

# 개요

**덮개공간(covering space)** 은 좁은 범위에서는 밑공간과 똑같지만 전체로는 밑공간 위에 여러 겹으로 놓인 공간이다. 실직선을 나선 모양으로 감아 원 위에 놓으면, 원의 각 점 위에 실직선의 점이 정수 간격으로 무한히 놓인다. 원을 $n$ 바퀴 도는 고리를 실직선으로 들어 올리면 출발점에서 $n$ 만큼 떨어진 곳에서 끝난다. 덮개공간은 이렇게 들어 올린 고리의 끝점 차이로 고리가 원을 몇 바퀴 감았는지 계산한다.

# 직관

$p(t)=e^{2\pi it}$ 로 실직선을 원에 보내면 원의 한 점 위에는 정수만큼 떨어진 점들이 놓이고, 원의 작은 호의 역상은 실직선의 겹치지 않는 구간들이다. 원에서 $n$ 바퀴 도는 고리를 이 사상으로 들어 올리면 $0$ 에서 시작해 $n$ 에서 끝나는 경로가 된다. 고리는 닫혀 있었는데 들어 올린 경로는 벌어지고, 벌어진 양이 감은 횟수다. 실직선에는 수축하지 않는 고리가 없으므로, 원에서 수축하지 않는 고리는 위로 들어 올리면 반드시 벌어진다.

원을 두 겹으로 감는 $z\mapsto z^2$ 를 대신 쓰면 두 바퀴 도는 고리는 위에서도 닫히고 한 바퀴 도는 고리는 닫히지 않는다. 덮개마다 위에서도 닫히는 고리들이 정해지고 그 모임이 [기본군](fundamental-group.md)의 부분군이다. 덮개가 클수록 그 부분군은 작아진다.

# 정의

## 덮개사상

연속 전사 $p:\tilde X\to X$ 가 **덮개사상(covering map)** 이라는 것은 각 $x\in X$ 가 열린 이웃 $U$ 를 가져 $p^{-1}(U)$ 가 서로소인 열린집합들의 합집합이고 $p$ 가 각각을 $U$ 와 위상동형으로 보낸다는 뜻이다. 그런 $U$ 를 **고르게 덮인 이웃(evenly covered neighborhood)** 이라 하고, $\tilde X$ 를 $X$ 의 **덮개공간(covering space)** 이라 한다.

$X$ 가 연결이면 $\lvert p^{-1}(x)\rvert$ 가 $x$ 에 무관하며 이를 덮개의 **겹 수(number of sheets)** 라 한다.

직관 절의 $p(t)=e^{2\pi it}$ 는 덮개사상이다. 원의 길이가 $1$ 보다 짧은 호 $U$ 는 고르게 덮인 이웃이고, $p^{-1}(U)$ 는 정수만큼 평행이동한 구간들의 합집합이다. 겹 수는 무한이다. $z\mapsto z^2$ 는 겹 수가 $2$ 인 덮개사상이다.

## 들어 올림

경로 $\gamma:\lbrack 0,1\rbrack\to X$ 와 점 $\tilde x_0\in p^{-1}(\gamma(0))$ 가 주어지면 $\tilde\gamma(0)=\tilde x_0$ 인 **들어 올림(lift)** $\tilde\gamma$, 곧 $p\circ\tilde\gamma=\gamma$ 인 경로가 유일하게 존재한다. $\gamma(t)=e^{2\pi int}$ 를 $p(t)=e^{2\pi it}$ 로 $0$ 에서 들어 올리면 $\tilde\gamma(t)=nt$ 이고 끝점이 $n$ 이다. 호모토피도 들어 올려지므로 서로 호모토픽한 두 고리의 들어 올림은 같은 끝점을 가진다.

## 기본군의 상

밑점을 고정하면 $p_\ast:\pi_1(\tilde X,\tilde x_0)\to\pi_1(X,x_0)$ 이 단사이고, 그 상이 위에서도 닫히는 고리들의 부분군이다. $z\mapsto z^2$ 에서 이 상은 $\pi_1(S^1)\cong\mathbb Z$ 의 부분군 $2\mathbb Z$ 다.

## 보편덮개

$\tilde X$ 가 단순연결인 덮개가 **보편덮개(universal cover)** 이고, 대응하는 부분군은 자명군이다. $\mathbb R\to S^1$ 은 $\mathbb R$ 이 단순연결이므로 원의 보편덮개다.

$X$ 가 연결, 국소 경로연결이고 준국소 단순연결이면 보편덮개가 존재하며 동형을 무시하면 유일하다. 마지막 조건은 각 점이 이웃을 가져 그 안의 고리가 $X$ 안에서 수축한다는 것이며, 하와이 귀걸이(Hawaiian earring)가 이 조건을 어긴다.

# 성질

## Galois 대응

$X$ 가 위 조건을 만족하면 밑점을 가진 연결 덮개들의 동형류에서 $\pi_1(X,x_0)$ 의 부분군들로 가는 다음 대응은 전단사다.

$$
(\tilde X,\tilde x_0)\ \longmapsto\ p_\ast\pi_1(\tilde X,\tilde x_0)\ \le\ \pi_1(X,x_0)
$$

덮개가 클수록 대응하는 부분군이 작으므로, 이 대응은 순서를 뒤집는다.

| 덮개 | 부분군 |
|---|---|
| 보편덮개 | 자명군 |
| $X$ 자신 | 전체 |
| $n$ 겹 덮개 | 지수 $n$ 인 부분군 |
| 정규 덮개 | 정규부분군 |
| 덮개 사이의 사상 | 부분군의 포함 |

[Galois 이론](galois-theory.md)의 체 확대와 부분군의 대응과 형태가 같고, 두 이론은 Grothendieck 의 Galois 이론으로 통합된다.

## 갑판 변환과 정규 덮개

갑판 변환군(deck transformation group) $\mathrm{Deck}(p)$ 는 $p\circ h=p$ 인 위상동형 $h$ 들의 군이며 각 층에 자유롭게 작용한다.

덮개가 정규라는 것은 갑판 변환군이 층 위에 추이적으로 작용한다는 뜻이다. 덮개가 정규일 필요충분조건은 대응 부분군 $H$ 가 정규부분군이라는 것이고, 그때 다음 동형이 성립한다.

$$
\mathrm{Deck}(p)\cong\pi_1(X,x_0)/H
$$

보편덮개에서는 $H$ 가 자명하므로 $\mathrm{Deck}(p)\cong\pi_1(X,x_0)$ 이고, 기본군이 보편덮개 위의 대칭군으로 실현된다.

## 몫 덮개

군 $G$ 가 공간 $Y$ 에 적절히 불연속적으로(properly discontinuously) [작용](group-actions.md)하면, 곧 각 점이 이웃 $U$ 를 가져 $gU\cap U\ne\emptyset$ 인 $g$ 가 항등원뿐이면, 몫사상 $Y\to Y/G$ 가 정규 덮개이고 갑판 변환군이 $G$ 다. 덮개를 만드는 표준적인 방법이다.

| 작용 | 덮개 | 기본군 |
|---|---|---|
| $\mathbb Z$ 가 $\mathbb R$ 에 평행이동 | $\mathbb R\to S^1$ | $\mathbb Z$ |
| $\mathbb Z^2$ 가 $\mathbb R^2$ 에 | $\mathbb R^2\to T^2$ | $\mathbb Z^2$ |
| $\mathbb Z/2$ 가 $S^n$ 에 대척점 | $S^n\to\mathbb{RP}^n$ | $n\ge2$ 일 때 $\mathbb Z/2$ |
| 자유군이 나무에 | 나무 $\to$ 꽃다발 | 자유군 |

## 원의 기본군

$\mathbb R$ 이 단순연결이고 $\mathbb R\to S^1$ 이 덮개이므로 이것이 보편덮개다. 갑판 변환군이 $\mathbb Z$ 이므로 $\pi_1(S^1)\cong\mathbb Z$ 다. 고리의 들어 올림의 끝점이 정수이고 이 대응이 준동형이며 전단사임을 확인해도 같은 결과가 나온다. [Brouwer 고정점 정리](brouwer-fixed-point.md)와 [대수학의 기본정리](fundamental-theorem-of-algebra.md)가 이 결과에서 따라온다.

## Nielsen–Schreier 정리

Nielsen–Schreier 정리(Nielsen–Schreier theorem)는 자유군의 모든 부분군이 자유군이라는 정리다.

증명은 계수 $n$ 인 자유군을 그래프의 기본군으로 보는 데서 시작한다. 계수 $n$ 인 자유군은 원 $n$ 개를 한 점에서 붙인 꽃다발의 기본군이다. [그래프](graphs.md)의 덮개공간은 다시 그래프이고 그래프의 기본군은 자유군이다. 부분군이 어떤 덮개에 대응하므로 자유군이다.

유한 지수 $k$ 인 부분군의 계수도 나온다. $k$ 겹 덮개 그래프의 [Euler 지표](euler-characteristic.md)가 $k$ 배이므로 계수는 $k(n-1)+1$ 이다.

## 들어 올림 판정

연결, 국소 경로연결 공간 $Y$ 와 사상 $f:Y\to X$ 에 대해 $f$ 가 $\tilde X$ 로 들어 올려질 필요충분조건은 다음 포함관계다.

$$
f_\ast\pi_1(Y,y_0)\subseteq p_\ast\pi_1(\tilde X,\tilde x_0)
$$

$Y$ 가 단순연결이면 조건이 자동으로 만족된다. 경로와 호모토피 들어 올림이 이 판정의 특수한 경우다.

# 활용

- 보편덮개를 찾으면 기본군이 갑판 변환군으로 나온다. 위 표의 사례가 그 방식이며 대칭성이 뚜렷한 공간에서 효율적이다. 반대로 기본군을 알면 덮개의 존재 여부가 부분군을 세는 문제가 된다.
- $\log z$ 나 $\sqrt z$ 는 정의역을 덮개로 바꾸면 한 값을 가지는 함수가 되고, 이 착상에서 [Riemann 곡면](riemann-surfaces.md)이 나왔다. 단일화 정리는 모든 단순연결 Riemann 곡면이 구, 복소평면, 단위원판 중 하나와 동형이라고 말하므로, 임의의 곡면의 기하가 구면기하, 유클리드 기하, 쌍곡기하로 분류된다.
- 기하적 군론(geometric group theory)은 군을 공간의 기본군으로 실현하고 그 덮개를 다룬다. Nielsen–Schreier 정리, Kurosh 부분군 정리, 그래프의 군 이론이 같은 방식으로 증명되고, Bass–Serre 이론은 나무 위의 작용으로 군의 분해를 읽는다.
- $\mathrm{SO}(3)$ 의 보편덮개 $\mathrm{SU}(2)$ 가 두 겹이므로 스핀 $1/2$ 입자는 $2\pi$ 회전에서 부호를 바꾼다. 2 차원 입자 배위공간의 기본군이 땋임군이 되는 것이 애니온의 근거다.

# 연관 문서

## 선수지식

- [기본군](fundamental-group.md)
- [군 작용](group-actions.md)

## 더 알아보기

### 위상의 계산

- [감김수](winding-number.md)
- [올화](fibrations.md)
- [공간형](space-forms.md)
- [쌍곡 3 다양체](hyperbolic-3-manifolds.md)

### 다른 분야의 쓰임

- [Lie 군](lie-groups.md)
- [Riemann 곡면](riemann-surfaces.md)
- [에탈 기본군](etale-fundamental-group.md)
- [등스펙트럼 다양체](isospectral-manifolds.md)
- [Poincaré 회전수](poincare-rotation-number.md)
- [Enriques 곡면](enriques-surfaces.md)
- [Hopf 곡면](hopf-surfaces.md)

#algebraic_topology #topology #group_theory
