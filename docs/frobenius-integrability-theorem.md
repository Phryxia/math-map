# Frobenius 적분가능성 정리

# 개요

**Frobenius 적분가능성 정리(Frobenius integrability theorem)** 는 공간의 점마다 평면 하나를 지정했을 때, 그 평면들에 모두 접하는 곡면이 있는지를 판정하는 정리다. 3차원 공간의 점마다 기울어진 평면을 하나씩 그려 두고, 어디서 출발해도 그 평면들에 접하며 이어지는 곡면을 찾는 문제가 이 꼴이다. 평면을 따라 한쪽으로 갔다 다른 쪽으로 갔다 하며 작은 사각형을 그렸을 때 출발점으로 돌아오지 못하고 평면 밖으로 밀려나면 곡면이 없고, 밀려나지 않으면 곡면이 있다. 정리는 이 판정을 평면 안의 두 [벡터장](vector-fields.md)의 Lie 괄호 계산 하나로 바꾼다.

# 직관

곡면 $z=x^2+y^2+c$ 의 점 $(x,y,z)$ 에서의 접평면은 두 벡터 $(1,0,2x)$ 와 $(0,1,2y)$ 로 생성된다. 이 두 벡터를 공간의 모든 점에 붙이면 점마다 평면이 하나씩 생긴다. 공간의 점 하나를 지나는 곡면은 $c$ 를 맞춰 하나로 정해지고, 그 곡면의 접평면이 지정한 평면이다.

이번에는 점 $(x,y,z)$ 에 두 벡터 $(1,0,y)$ 와 $(0,1,0)$ 이 생성하는 평면을 붙인다. 그래프 $z=g(x,y)$ 가 이 평면들에 접하려면 접평면을 생성하는 $(1,0,g\_x)$ 와 $(0,1,g\_y)$ 가 지정한 평면에 들어야 하므로 $g\_x=y$ 이고 $g\_y=0$ 이다. 첫 식을 $y$ 로 미분하면 $g\_{xy}=1$ 이고 둘째 식을 $x$ 로 미분하면 $g\_{yx}=0$ 이다. 매끄러운 함수의 혼합 편미분은 같아야 하므로 그런 $g$ 는 없다.

막힌 자리는 혼합 편미분의 순서다. $x$ 방향으로 먼저 움직이고 $y$ 방향으로 움직인 결과와 순서를 바꾼 결과가 높이 $z$ 에서 어긋난다. 두 평면 벡터를 벡터장 $X=\partial\_x+y\thinspace\partial\_z$ 와 $Y=\partial\_y$ 로 보면, 이 어긋남은 다음 계산으로 나온다.

$$
\lbrack X,Y\rbrack f=X(f\_y)-Y(f\_x+yf\_z)=-f\_z
$$

곧 $\lbrack X,Y\rbrack=-\partial\_z$ 이고, $(0,0,1)$ 은 지정한 평면에 들지 않는다. 첫 예의 $X=\partial\_x+2x\thinspace\partial\_z$ 와 $Y=\partial\_y+2y\thinspace\partial\_z$ 는 $\lbrack X,Y\rbrack=0$ 이어서 어긋남이 없고 곡면이 있다. Frobenius 적분가능성 정리는 이 괄호가 평면 안에 머무는 것이 곡면이 있을 필요충분조건이라는 정리다.

# 정의

## 분포

매끄러운 [다양체](manifolds.md) $M$ 위의 $k$ 차원 **분포(distribution)** $D$ 는 각 점 $p$ 에 접공간의 $k$ 차원 부분공간 $D\_p\subset T\_pM$ 을 대응시킨 것으로, 각 점의 근방에서 $D\_q$ 를 생성하는 매끄러운 벡터장 $X\_1,\dots,X\_k$ 가 있는 것이다. 벡터장 $X$ 가 모든 점에서 $X(p)\in D\_p$ 이면 $X$ 가 $D$ 에 속한다고 한다.

직관 절의 두 평면 모음은 $\mathbb R^3$ 위의 2차원 분포다. 첫째는 $\partial\_x+2x\thinspace\partial\_z$ 와 $\partial\_y+2y\thinspace\partial\_z$ 가, 둘째는 $\partial\_x+y\thinspace\partial\_z$ 와 $\partial\_y$ 가 생성한다.

## 적분다양체

$D$ 의 **적분다양체(integral manifold)** 는 $M$ 의 부분다양체 $N$ 으로, 모든 점 $q\in N$ 에서 $T\_qN=D\_q$ 인 것이다. 모든 점이 어떤 적분다양체에 들어 있으면 $D$ 를 **적분가능(integrable)** 이라 한다.

첫째 분포에서 곡면 $z=x^2+y^2+c$ 가 적분다양체이고, 모든 점이 이 가운데 하나에 들어 있으므로 첫째 분포는 적분가능이다. 둘째 분포는 직관 절의 혼합 편미분 계산 때문에 어느 점에서도 적분다양체가 없다.

## 대합성

$D$ 에 속하는 임의의 두 벡터장 $X,Y$ 에 대해 Lie 괄호 $\lbrack X,Y\rbrack$ 도 $D$ 에 속하면 $D$ 를 **대합적(involutive)** 이라 한다. $D$ 가 $X\_1,\dots,X\_k$ 로 생성되면 모든 $i,j$ 에 대해 $\lbrack X\_i,X\_j\rbrack$ 가 $D$ 에 속하는지만 확인하면 된다. 괄호는 다음을 만족하므로, 생성원을 함수 계수로 결합해도 괄호가 $D$ 에 남는다.

$$
\lbrack X,fY\rbrack=f\lbrack X,Y\rbrack+(Xf)Y
$$

첫째 분포는 생성원의 괄호가 $0$ 이므로 대합적이고, 둘째 분포는 $\lbrack X,Y\rbrack=-\partial\_z$ 가 $D$ 에 속하지 않으므로 대합적이 아니다.

# 성질

## Frobenius 적분가능성 정리

분포 $D$ 가 적분가능인 것과 대합적인 것은 동치다. 이때 각 점 $p$ 근방에 좌표 $(y^1,\dots,y^n)$ 이 있어 $D$ 가 $\partial/\partial y^1,\dots,\partial/\partial y^k$ 로 생성되고, $y^{k+1},\dots,y^n$ 을 상수로 고정한 조각이 적분다양체다.[^1]

적분가능이면 대합적인 쪽. $X,Y$ 가 $D$ 에 속하면 적분다양체 $N$ 위에서 둘 다 $N$ 에 접하는 벡터장이다. $N$ 위의 함수에 대한 작용으로 계산한 $\lbrack X,Y\rbrack$ 도 $N$ 에 접하므로 $D$ 에 속한다.

대합적이면 적분가능인 쪽의 요지.

1. $p$ 근방에서 좌표를 골라 처음 $k$ 개 좌표로의 사영이 $D\_p$ 위에서 동형이 되게 한다. 그러면 $D$ 의 생성원을 $X\_i=\partial\_i+\sum\_{j\gt k}a\_i^j\partial\_j$ ($i=1,\dots,k$) 꼴로 잡을 수 있다.
2. $\lbrack X\_i,X\_l\rbrack$ 를 계산하면 $\partial\_1,\dots,\partial\_k$ 성분이 없다. 대합성으로 이 괄호는 $D$ 에 속하는데, $D$ 의 벡터는 처음 $k$ 성분으로 정해지므로 $\lbrack X\_i,X\_l\rbrack=0$ 이다.
3. 괄호가 $0$ 인 벡터장의 흐름은 서로 교환하므로, 점 $q$ 에서 $X\_1,\dots,X\_k$ 의 흐름을 시각 $t\_1,\dots,t\_k$ 만큼 차례로 따라간 점을 $(t\_1,\dots,t\_k)$ 의 함수로 보면 $k$ 차원 조각이 나오고 그 접공간이 $D$ 다. 이 조각들의 매개변수와 나머지 좌표를 합친 것이 위의 좌표 $(y^1,\dots,y^n)$ 이다.

$k=1$ 이면 벡터장 하나의 괄호는 $\lbrack X,X\rbrack=0$ 이므로 모든 1차원 분포가 적분가능이고, 정리는 [상미분방정식](ordinary-differential-equations.md)의 해가 존재한다는 사실과 같다.

## 미분형식으로 쓴 판정

분포 $D$ 는 1형식 $\theta^{k+1},\dots,\theta^n$ 의 공통 핵으로 적을 수 있다. [미분형식](differential-forms.md)의 외미분은 두 벡터장에 대해 다음을 만족한다.

$$
d\theta(X,Y)=X(\theta(Y))-Y(\theta(X))-\theta(\lbrack X,Y\rbrack)
$$

$X,Y$ 가 $D$ 에 속하면 앞의 두 항이 $0$ 이므로, $D$ 가 대합적인 것은 $D$ 위에서 모든 $d\theta^j$ 가 $0$ 인 것과 동치다. 여차원이 $1$ 이어서 $D=\ker\theta$ 이면 이 조건은 $\theta\wedge d\theta=0$ 이다.

직관 절의 둘째 분포는 $\theta=dz-y\thinspace dx$ 의 핵이다. $d\theta=dx\wedge dy$ 이므로 $\theta\wedge d\theta=dz\wedge dx\wedge dy\ne0$ 이고 적분가능이 아니다. 이처럼 $\theta\wedge d\theta$ 가 어디서도 $0$ 이 아닌 분포가 [접촉 구조](contact-structures.md)다. 첫째 분포는 $\theta=dz-2x\thinspace dx-2y\thinspace dy$ 의 핵이고 $d\theta=0$ 이다.

## 엽층

대합적 분포의 극대 연결 적분다양체들은 $M$ 을 겹치지 않게 나눈다. 이 분할이 [엽층](foliations.md)이고, 각 극대 적분다양체를 잎(leaf)이라 한다.[^1] 잎은 단사로 몰입된 부분다양체이지만 닫힌 부분집합이 아닐 수 있다. 원환면 $\mathbb R^2/\mathbb Z^2$ 위에서 기울기가 무리수 $\alpha$ 인 벡터장 $\partial\_x+\alpha\thinspace\partial\_y$ 가 생성하는 1차원 분포의 잎은 원환면에서 조밀한 직선이다.

[^1]: John M. Lee, *Introduction to Smooth Manifolds*, 2판, Springer, 2013, 19 장. 국소 정리, 미분형식으로 쓴 판정, 전역 정리(엽층)가 이 장에 있다.

# 활용

- Lie 부분군. [Lie 군](lie-groups.md)의 [Lie 대수](lie-algebras.md)의 부분대수 $\mathfrak h$ 에 대해, $\mathfrak h$ 의 원소를 왼쪽불변 벡터장으로 펼친 분포는 괄호로 닫혀 대합적이다. 항등원을 지나는 잎이 $\mathrm{Lie}(H)=\mathfrak h$ 인 연결 부분군 $H$ 이고, 이것이 부분대수와 연결 부분군의 대응이다.
- 상태 선형화. [되먹임 선형화](feedback-linearization.md)에서 입력이 하나인 비선형계를 좌표변환과 되먹임으로 선형계로 바꿀 수 있는 조건 가운데 하나가 분포 $\mathrm{span}\lbrace g,\dots,\mathrm{ad}\_f^{n-2}g\rbrace$ 의 대합성이다. 정리로 이 분포의 적분다양체가 존재하고, 그 적분다양체를 등위집합으로 갖는 함수가 선형화하는 출력이다.
- 편미분방정식의 연립계. $\partial u/\partial x^i=F\_i(x,u)$ ($i=1,\dots,k$) 꼴의 연립계는 그래프 $u=u(x)$ 가 분포에 접하는 문제다. 해가 모든 초기값에 대해 존재하는 것은 이 분포가 대합적인 것, 곧 혼합 편미분이 맞는 조건 $\partial F\_i/\partial x^j+F\_j\thinspace\partial F\_i/\partial u$ 가 $i,j$ 에 대해 대칭인 것과 동치다.
- 접속의 평탄성. [벡터다발](vector-bundles.md)의 접속이 정하는 수평 분포가 대합적인 것은 곡률이 $0$ 인 것과 동치다. 그때 수평 적분다양체가 국소적으로 평행한 단면을 준다.

# 연관 문서

## 선수지식

- [벡터장](vector-fields.md)
- [미분형식](differential-forms.md)

## 더 알아보기

- [엽층](foliations.md)
- [Chow–Rashevskii 정리](chow-rashevskii-theorem.md)
- [접촉 구조](contact-structures.md)

#differential_geometry #analysis #topology
