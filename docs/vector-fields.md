# 벡터장

# 개요

**벡터장(vector field)** 은 곡면이나 공간의 점마다 그 점에서 나가는 화살표 하나를 붙인 것이다. 지구 표면의 각 지점에 그 자리의 바람 방향과 세기를 화살표로 그린 일기도가 벡터장이다. 풍선 하나를 띄우면 풍선은 지나는 자리마다 그 화살표를 따라 움직이고, 어디로 가는지는 화살표들이 정하는 미분방정식을 풀어 알아낸다. 벡터장은 화살표를 따라 움직이는 흐름과, 화살표 방향으로 함수를 미분하는 연산을 한 대상으로 다룬다.

# 직관

평면에서 $\dot x=F(x)$ 꼴 [상미분방정식](ordinary-differential-equations.md)을 푼다. 여기서 $F$ 는 $\mathbb R^2$ 에서 $\mathbb R^2$ 로 가는 함수이고, 각 점에서 속도를 지정한다. 구면에서 같은 방정식을 쓰려면 지정한 속도가 구면을 벗어나지 않아야 한다.

단위구면에서 $F(x,y,z)=(-y,x,0)$ 을 둔다. $\langle F(p),p\rangle=-xy+yx=0$ 이므로 $F(p)$ 는 $p$ 에서 구면에 접한다. $\dot p=F(p)$ 의 해는 $z$ 축을 중심으로 일정한 각속도로 도는 곡선이고, 위도를 따라 돈다. 북극 $(0,0,1)$ 과 남극에서는 $F=0$ 이라 곡선이 그 점에 머문다.

좌표로 적으면 성분이 좌표에 따라 달라진다. 구면의 한 쪽을 평면에 펴서 좌표 $(u,v)$ 를 잡으면 $F$ 의 성분은 $(-y,x,0)$ 이 아니라 그 좌표에서 계산한 두 개의 수다. 성분이 좌표에 의존하므로 성분으로는 벡터장을 정의할 수 없다.

좌표에 의존하지 않는 것은 함수에 대한 작용이다. 매끄러운 함수 $f$ 에 대해 $F$ 방향의 변화율 $Ff$ 는 좌표를 어떻게 잡아도 같은 수이고, $f\mapsto Ff$ 는 곱의 미분법칙을 만족하는 [선형사상](linear-maps.md)이다. 그 성질을 만족하는 사상을 벡터장으로 정의한다.

# 정의

매끄러운 다양체 $M$ 의 **벡터장** 은 [접다발](tangent-bundle.md)의 매끄러운 단면 $X:M\to TM$ 이다. 곧 각 점 $p$ 에 $X(p)\in T_pM$ 을 매끄럽게 대응시킨다. 좌표 $(x^1,\dots,x^n)$ 에서는

$$X=\sum\_{i=1}^{n}X^i\frac{\partial}{\partial x^i},\qquad X^i\in C^\infty(U)$$

로 적는다. $M$ 의 벡터장 전체를 $\Gamma(TM)$ 으로 쓴다. 직관 절의 $F(x,y,z)=(-y,x,0)$ 을 단위구면에 제한한 것이 벡터장이다.

벡터장 $X$ 는 함수 $f\in C^\infty(M)$ 에 $Xf\in C^\infty(M)$ 을 대응시키고, 이 대응은 선형이며 $X(fg)=fXg+gXf$ 를 만족한다. 구면의 $F$ 는 $f=x$ 를 $-y$ 로, $f=z$ 를 $0$ 으로 보낸다.

## 적분곡선과 흐름

$\dot\gamma(t)=X(\gamma(t))$ 를 만족하는 곡선 $\gamma$ 를 $X$ 의 **적분곡선(integral curve)** 이라 한다. 각 점을 지나는 적분곡선이 유일하므로, $\phi_t(p)$ 를 $p$ 에서 출발한 적분곡선의 시각 $t$ 의 위치로 정의한 사상족을 $X$ 의 **흐름(flow)** 이라 한다. 모든 적분곡선이 $\mathbb R$ 전체로 연장되면 $X$ 를 **완비(complete)** 라 한다.

구면의 $F$ 의 흐름 $\phi_t$ 는 $z$ 축 둘레로 각 $t$ 만큼 돌리는 회전이고 $F$ 는 완비다. 실직선 위의 $X=x^2\partial\_x$ 는 적분곡선이 $x(t)=x\_0/(1-x\_0t)$ 이고 $x\_0\gt0$ 이면 $t=1/x\_0$ 에서 무한으로 가므로 완비가 아니다.

## Lie 괄호

두 벡터장 $X,Y$ 에 대해

$$\lbrack X,Y\rbrack f=X(Yf)-Y(Xf)$$

로 정의한 $\lbrack X,Y\rbrack$ 를 **Lie 괄호(Lie bracket)** 라 한다. 평면에서 다음이 나오므로 $\lbrack\partial\_x,x\partial\_y\rbrack=\partial\_y$ 다.

$$
\lbrack\partial\_x,x\partial\_y\rbrack f=\partial\_x(xf\_y)-xf\_{yx}=f\_y
$$

# 성질

## 미분과 벡터장의 대응

곱의 미분법칙을 만족하는 $C^\infty(M)$ 의 선형사상은 모두 벡터장에서 온다. 두 벡터장의 Lie 괄호에서는 2 계 항이 상쇄되어 곱의 미분법칙이 남으므로, $\lbrack X,Y\rbrack$ 은 다시 벡터장이다.

## 흐름의 성질

$X$ 가 완비이면 $\phi_t$ 는 각 $t$ 에서 미분동형이고 $\phi_t\circ\phi_s=\phi\_{t+s}$, $\phi_0=\mathrm{id}$ 다.[^1] 곧 흐름은 미분동형군으로 가는 1 매개변수 군 준동형이다. 콤팩트 다양체 위의 벡터장은 모두 완비다.

## Lie 대수 구조

괄호는 반대칭이고 Jacobi 항등식을 만족하므로 $\Gamma(TM)$ 은 Lie 괄호로 무한차원 Lie 대수다. 괄호는 $C^\infty(M)$ 선형이 아니고 $\lbrack X,fY\rbrack=f\lbrack X,Y\rbrack+(Xf)Y$ 를 만족한다.

## 괄호와 흐름의 교환

$X$ 와 $Y$ 의 흐름이 서로 교환하는 것과 $\lbrack X,Y\rbrack=0$ 인 것은 동치다.[^1] 괄호는 $Y$ 를 $X$ 의 흐름으로 끌어온 것의 $t$ 에 대한 미분, 곧 [Lie 미분](lie-derivative.md) $L_XY$ 와 같고, 그 미분이 $0$ 이라는 것이 $Y$ 가 흐름에 불변이라는 뜻이다.

## 흐름 상자 정리

흐름 상자 정리(flow box theorem)에 따르면 $X(p)\ne 0$ 이면 $p$ 의 어떤 좌표근방에서 $X=\partial/\partial x^1$ 이다.[^1] 영점이 아닌 점 근방에서 벡터장은 모두 같은 모양이므로, 벡터장의 국소 불변량은 영점에서만 생긴다.

## 영점의 장애

짝수 차원 구면 $S^{2n}$ 에는 영점이 없는 벡터장이 없다는 것이 [털난 공 정리](hairy-ball-theorem.md)다. 닫힌 연결 다양체 $M$ 에 영점이 없는 벡터장이 있는 것과 [Euler 지표](euler-characteristic.md) $\chi(M)=0$ 인 것이 동치이고, $\chi(S^{2n})=2$ 다. 영점이 유한 개인 벡터장에서 영점의 지수의 합이 $\chi(M)$ 이라는 것이 [Poincaré–Hopf 정리](poincare-hopf.md)다.

[^1]: John M. Lee, *Introduction to Smooth Manifolds*, 2판, Springer, 2013. 벡터장과 미분의 대응은 8 장, 흐름과 흐름 상자 정리는 9 장, Lie 괄호와 흐름의 교환은 8 장과 9 장이다.

# 활용

- Lie 군의 Lie 대수. [Lie 군](lie-groups.md)의 좌불변 벡터장은 단위원에서의 값으로 정해지고, 그 공간이 Lie 괄호로 닫혀 [Lie 대수](lie-algebras.md)가 된다. 흐름이 1 매개변수 부분군이다.
- 미분형식과의 쌍대. [미분형식](differential-forms.md)은 벡터장에 함수를 주는 대상이고, 외미분의 공식이 형식에 벡터장을 넣은 값과 Lie 괄호로 적힌다.
- 역학계. 벡터장의 흐름이 연속시간 역학계이고, 영점이 평형점이다. 평형점에서의 선형화가 국소적 거동을 정한다.
- 측지선 흐름. 접다발 위의 벡터장으로 적은 측지선 방정식의 흐름이 [측지선](geodesics.md) 흐름이고, 그 궤도가 다양체의 측지선이다.

# 연관 문서

## 선수지식

- [다양체](manifolds.md)

## 더 알아보기

- [Lie 미분](lie-derivative.md)
- [Frobenius 적분가능성 정리](frobenius-integrability-theorem.md)
- [Poincaré–Hopf 정리](poincare-hopf.md)
- [털난 공 정리](hairy-ball-theorem.md)
- [Ehresmann 정리](ehresmann-theorem.md)

#differential_geometry #analysis #topology
